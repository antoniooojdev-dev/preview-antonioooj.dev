"""
ventas.py · Registro de las ventas de scripts (Tebex).

Tebex cobra, entrega el script en la cuenta de Cfx.re del cliente y guarda el dinero en tu
monedero de Tebex: nada de eso pasa por aquí. Esta parte recibe el aviso (webhook) de cada
pago, lo apunta en la tabla «ventas», te escribe por Discord y lo enseña en /admin › Ventas.

Alta, en creator.tebex.io → Developers → Webhooks → Endpoints:
  1. Add Endpoint → https://antonioooj.dev/api/tebex/webhook con los eventos payment.*
  2. Copia la clave secreta a TEBEX_WEBHOOK_SECRET en api/.env (se lee al momento, sin reiniciar)
  3. Pulsa Validate

Solo se acepta lo que viene firmado con esa clave. No se guardan el correo, la IP ni el nombre
real del comprador: están en el panel de Tebex.
"""
import hashlib
import hmac
import json
import os

from dotenv import dotenv_values
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request

import db
import notificar

RUTA = "/api/tebex/webhook"
_ENV = os.path.join(os.path.dirname(__file__), ".env")

# evento de Tebex -> estado de la venta
ESTADOS = {
    "payment.completed": "pagada",
    "payment.declined": "rechazada",
    "payment.refunded": "reembolsada",
    "payment.dispute.opened": "disputa",
    "payment.dispute.won": "pagada",
    "payment.dispute.lost": "disputa_perdida",
    "payment.dispute.closed": "disputa_cerrada",
}
AVISOS = {
    "pagada": ("💸 Nueva venta", notificar.VERDE),
    "reembolsada": ("↩️ Venta reembolsada", notificar.GRIS),
    "disputa": ("⚠️ Disputa abierta en un pago", notificar.ROJO),
    "disputa_perdida": ("❌ Disputa perdida", notificar.ROJO),
    "disputa_cerrada": ("Disputa cerrada", notificar.GRIS),
}


def _clave() -> str:
    valores = dotenv_values(_ENV) if os.path.isfile(_ENV) else {}
    return (valores.get("TEBEX_WEBHOOK_SECRET") or os.getenv("TEBEX_WEBHOOK_SECRET") or "").strip()


def firma(cuerpo: bytes, clave: str) -> str:
    """HMAC-SHA256 del SHA-256 (en hexadecimal) del cuerpo tal como llega."""
    return hmac.new(clave.encode(), hashlib.sha256(cuerpo).hexdigest().encode(), hashlib.sha256).hexdigest()


def _texto(v, maximo: int = 120) -> str:
    return str(v if v is not None else "").strip()[:maximo]


def _importe(v) -> float:
    try:
        return round(float((v or {}).get("amount") or 0), 2)
    except (AttributeError, TypeError, ValueError):
        return 0.0


def _venta(s: dict, estado: str) -> dict:
    cliente = s.get("customer") or {}
    usuario = cliente.get("username") or {}
    tasas = s.get("fees") or {}
    return {
        "transaccion": _texto(s.get("transaction_id"), 80),
        "estado": estado,
        "importe": _importe(s.get("price_paid")),
        "moneda": _texto((s.get("price_paid") or {}).get("currency"), 3) or "EUR",
        "impuestos": _importe(tasas.get("tax")),
        "comision": _importe(tasas.get("gateway")),
        "metodo": _texto((s.get("payment_method") or {}).get("name"), 60),
        "usuario": _texto(usuario.get("username"), 80),
        "usuario_id": _texto(usuario.get("id"), 40),
        "pais": _texto(cliente.get("country"), 2),
        "productos": json.dumps([_texto(p.get("name")) for p in (s.get("products") or [])[:20]], ensure_ascii=False),
    }


def _json(v) -> dict:
    return {k: v[k] for k in v.keys() if k != "productos"} | {"productos": json.loads(v["productos"])}


def crear_router(solo_admin, admin_ids) -> APIRouter:
    r = APIRouter()

    async def avisar(v: dict):
        titulo, color = AVISOS[v["estado"]]
        e = notificar.embed(titulo, ", ".join(json.loads(v["productos"])), color, [
            ("Importe", f"{v['importe']:.2f} {v['moneda']}", True),
            ("Comprador (Cfx.re)", v["usuario"], True),
            ("Método", v["metodo"], True),
            ("Transacción", v["transaccion"], False),
        ])
        for uid in admin_ids:
            await notificar.md(uid, e)

    @r.post(RUTA)
    async def webhook(request: Request, tareas: BackgroundTasks):
        cuerpo = await request.body()
        try:
            d = json.loads(cuerpo)
            tipo, id_, s = d["type"], str(d["id"])[:80], d.get("subject") or {}
        except (ValueError, KeyError, TypeError):
            raise HTTPException(400, "Aviso no válido")
        # Comprobación de la dirección al darla de alta: solo se devuelve su id
        if tipo == "validation.webhook":
            return {"id": id_}
        clave = _clave()
        if not clave:
            raise HTTPException(503, "Falta TEBEX_WEBHOOK_SECRET")     # Tebex lo reintenta más tarde
        if not hmac.compare_digest(firma(cuerpo, clave).encode(), (request.headers.get("x-signature") or "").encode()):
            raise HTTPException(404, "No encontrado")
        estado = ESTADOS.get(tipo)
        if estado and isinstance(s, dict) and s.get("transaction_id"):
            v = _venta(s, estado)
            # Tebex puede repetir un aviso o mandarlos desordenados: solo se avisa si algo cambia
            if db.guardar_venta(v, ganada=tipo == "payment.dispute.won") and estado in AVISOS:
                tareas.add_task(avisar, v)
        return {"id": id_}

    @r.get("/api/panel/ventas", dependencies=[Depends(solo_admin)])
    def listar():
        return {"configurado": bool(_clave()), "ventas": [_json(v) for v in db.ventas()]}

    return r
