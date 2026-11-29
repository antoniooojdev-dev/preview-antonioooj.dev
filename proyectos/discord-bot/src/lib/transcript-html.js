// Transcripción de un ticket en HTML: un solo archivo que se abre en el navegador y se ve como
// el canal (avatares, nombres, horas, formato de Discord, imágenes y recuadros del bot).
// Lo usan los servidores extra (src/servidores.js) al cerrar un ticket.

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const hex = (n) => `#${Number(n ?? 0xfad97f).toString(16).padStart(6, "0")}`;

/** Fecha legible en la zona horaria del bot */
const fecha = (ms, tz, opts = { dateStyle: "short", timeStyle: "short" }) => new Date(ms).toLocaleString("es-ES", { timeZone: tz, ...opts });

/** «hace 5 min» respecto al momento de cerrar el ticket */
function hace(ms) {
  const min = Math.max(0, Math.round((Date.now() - ms) / 60_000));
  if (min < 1) return "hace un momento";
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 48) return `hace ${h} h`;
  return `hace ${Math.round(h / 24)} días`;
}

/**
 * Markdown de Discord → HTML (subconjunto: encabezados, -#, citas, bloques de código, negrita,
 * cursiva, subrayado, tachado, spoiler, código, enlaces y menciones).
 */
function markdown(texto, ctx) {
  const bloques = [];
  // bloques de código fuera primero para no tocar su interior
  let t = String(texto ?? "").replace(/```(?:\w+\n)?([\s\S]*?)```/g, (_, code) => {
    bloques.push(`<pre><code>${esc(code.replace(/^\n|\n$/g, ""))}</code></pre>`);
    return `\u0000${bloques.length - 1}\u0000`;
  });
  t = esc(t);

  // menciones y marcas de tiempo (ya escapadas: &lt;@id&gt;)
  t = t
    .replace(/&lt;@!?(\d+)&gt;/g, (_, id) => `<span class="mencion">@${esc(ctx.usuario(id))}</span>`)
    .replace(/&lt;@&amp;(\d+)&gt;/g, (_, id) => `<span class="mencion">@${esc(ctx.rol(id))}</span>`)
    .replace(/&lt;#(\d+)&gt;/g, (_, id) => `<span class="mencion">#${esc(ctx.canal(id))}</span>`)
    .replace(/&lt;t:(\d+)(?::([tTdDfFR]))?&gt;/g, (_, s, estilo) =>
      `<span class="hora">${esc(estilo === "R" ? hace(Number(s) * 1000) : fecha(Number(s) * 1000, ctx.tz))}</span>`)
    .replace(/&lt;a?:(\w+):\d+&gt;/g, ":$1:");

  // en línea
  t = t
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__([\s\S]+?)__/g, "<u>$1</u>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/~~([\s\S]+?)~~/g, "<s>$1</s>")
    .replace(/\|\|([\s\S]+?)\|\|/g, '<span class="spoiler">$1</span>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s<]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');

  // por líneas: encabezados, texto pequeño y citas
  t = t
    .split("\n")
    .map((l) => {
      if (/^### /.test(l)) return `<h3>${l.slice(4)}</h3>`;
      if (/^## /.test(l)) return `<h2>${l.slice(3)}</h2>`;
      if (/^# /.test(l)) return `<h1>${l.slice(2)}</h1>`;
      if (/^-# /.test(l)) return `<small>${l.slice(3)}</small>`;
      if (/^&gt; ?/.test(l)) return `<blockquote>${l.replace(/^&gt; ?/, "")}</blockquote>`;
      return `${l}<br>`;
    })
    .join("")
    .replace(/(<br>)+$/, "");

  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => bloques[i]);
}

/** Componentes v2 (recuadros del bot) → HTML */
function componentes(lista, ctx) {
  return lista
    .map((c) => {
      switch (c.type) {
        case 17: // contenedor
          return `<div class="caja" style="--barra:${c.accent_color != null ? hex(c.accent_color) : "#4e5058"}">${componentes(c.components ?? [], ctx)}</div>`;
        case 9: // sección con miniatura o botón
          return `<div class="seccion"><div>${componentes(c.components ?? [], ctx)}</div>${
            c.accessory?.type === 11 ? `<img class="mini" src="${esc(c.accessory.media?.url)}" alt="">` : ""
          }</div>`;
        case 10: // texto
          return `<div class="texto">${markdown(c.content, ctx)}</div>`;
        case 14: // separador
          return c.divider === false ? `<div class="hueco"></div>` : `<hr class="${c.spacing === 2 ? "grande" : ""}">`;
        case 12: // galería
          return `<div class="galeria">${(c.items ?? []).map((i) => `<img src="${esc(i.media?.url)}" alt="">`).join("")}</div>`;
        case 1: // fila de botones/menús
          return `<div class="botones">${(c.components ?? [])
            .map((b) => (b.type === 2 ? `<span class="boton">${esc([b.emoji?.name, b.label].filter(Boolean).join(" "))}</span>` : `<span class="boton">${esc(b.placeholder ?? "Menú")}</span>`))
            .join("")}</div>`;
        default:
          return "";
      }
    })
    .join("");
}

/** Embeds clásicos → HTML */
function embeds(lista, ctx) {
  return lista
    .map(
      (e) => `<div class="caja" style="--barra:${e.color != null ? hex(e.color) : "#4e5058"}">
        ${e.title ? `<div class="titulo">${markdown(e.title, ctx)}</div>` : ""}
        ${e.description ? `<div class="texto">${markdown(e.description, ctx)}</div>` : ""}
        ${(e.fields ?? []).map((f) => `<div class="campo"><b>${markdown(f.name, ctx)}</b><div>${markdown(f.value, ctx)}</div></div>`).join("")}
        ${e.image?.url ? `<img class="imagen" src="${esc(e.image.url)}" alt="">` : ""}
      </div>`,
    )
    .join("");
}

/**
 * @param {import("discord.js").Message[]} mensajes en orden cronológico
 * @param {{ guild, channel, nombre, logo, color, tz, ticket, tipo, numero, asunto, resolucion, cerradoPor, atendidoPor, abiertoPor,
 *   incrustadas?: Map<string,string> }} info  incrustadas: url de imagen adjunta → data: (las de Discord caducan)
 */
export function transcriptHtml(mensajes, info) {
  const { guild, channel, tz } = info;
  const ctx = {
    tz,
    usuario: (id) => guild.members.cache.get(id)?.displayName ?? mensajes.find((m) => m.author.id === id)?.author.username ?? id,
    rol: (id) => guild.roles.cache.get(id)?.name ?? id,
    canal: (id) => guild.channels.cache.get(id)?.name ?? id,
  };
  const acento = hex(info.color);

  const filas = [];
  let anterior = null;
  for (const m of mensajes) {
    const autor = m.member?.displayName ?? m.author.globalName ?? m.author.username;
    const avatar = m.member?.displayAvatarURL?.({ extension: "png", size: 64 }) ?? m.author.displayAvatarURL({ extension: "png", size: 64 });
    // mensajes seguidos del mismo autor (menos de 5 min) se agrupan como en Discord
    const seguido = anterior && anterior.author.id === m.author.id && m.createdTimestamp - anterior.createdTimestamp < 5 * 60_000;
    anterior = m;

    const cuerpo = [
      m.content ? `<div class="texto">${markdown(m.content, ctx)}</div>` : "",
      m.components?.length ? componentes(m.components.map((c) => c.toJSON?.() ?? c), ctx) : "",
      m.embeds?.length ? embeds(m.embeds.map((e) => e.toJSON?.() ?? e), ctx) : "",
      ...[...(m.attachments?.values() ?? [])]
        .filter((a) => !(m.components?.length && a.name === "banner.jpg"))
        .map((a) =>
          a.contentType?.startsWith("image/")
            ? `<img class="imagen" src="${esc(info.incrustadas?.get(a.url) ?? a.url)}" alt="${esc(a.name)}">`
            : `<a class="archivo" href="${esc(a.url)}" target="_blank" rel="noopener">📎 ${esc(a.name)}</a>`,
        ),
    ].join("");

    filas.push(
      seguido
        ? `<div class="msg seguido"><span class="hora-lado">${esc(fecha(m.createdTimestamp, tz, { timeStyle: "short" }))}</span><div class="cuerpo">${cuerpo}</div></div>`
        : `<div class="msg"><img class="avatar" src="${esc(avatar)}" alt=""><div class="cuerpo">
            <div class="cab"><span class="autor" style="${m.member?.displayHexColor && m.member.displayHexColor !== "#000000" ? `color:${m.member.displayHexColor}` : ""}">${esc(autor)}</span>${
              m.author.bot ? '<span class="bot">BOT</span>' : ""
            }<span class="hora">${esc(fecha(m.createdTimestamp, tz))}</span></div>${cuerpo}</div></div>`,
    );
  }

  const dato = (k, v) => `<div class="dato"><span>${esc(k)}</span><b>${v}</b></div>`;
  const t = info.ticket;

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(info.nombre)} · Ticket #${esc(info.numero)}</title>
<style>
  :root { --acento: ${acento}; --fondo: #0d0b08; --panel: #16130e; --caja: #1c1812; --texto: #e9e4da; --suave: #9b9384; --linea: #2b261d; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--fondo); color: var(--texto); font: 15px/1.45 "gg sans", "Segoe UI", system-ui, -apple-system, sans-serif; }
  a { color: #6cb4ff; }
  header { background: linear-gradient(180deg, #1d180f, var(--fondo)); border-bottom: 1px solid var(--linea); }
  .cabecera { max-width: 960px; margin: 0 auto; padding: 28px 20px 22px; display: flex; gap: 18px; align-items: center; }
  .cabecera img { width: 76px; height: 76px; border-radius: 18px; border: 1px solid var(--acento); object-fit: cover; }
  .cabecera small { color: var(--acento); letter-spacing: .14em; font-weight: 700; text-transform: uppercase; font-size: 12px; }
  .cabecera h1 { margin: 2px 0 4px; font-size: 24px; }
  .cabecera p { margin: 0; color: var(--suave); }
  .datos { max-width: 960px; margin: 0 auto; padding: 0 20px 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
  .dato { background: var(--panel); border: 1px solid var(--linea); border-radius: 10px; padding: 10px 12px; }
  .dato span { display: block; color: var(--suave); font-size: 11px; text-transform: uppercase; letter-spacing: .08em; }
  .dato b { font-weight: 600; }
  main { max-width: 960px; margin: 0 auto; padding: 18px 20px 40px; }
  .msg { display: flex; gap: 14px; padding: 6px 8px; border-radius: 6px; margin-top: 12px; }
  .msg.seguido { margin-top: 0; padding-left: 8px; }
  .msg:hover { background: #ffffff06; }
  .avatar { width: 40px; height: 40px; border-radius: 50%; flex: none; }
  .hora-lado { width: 40px; flex: none; color: transparent; font-size: 11px; text-align: right; padding-top: 3px; }
  .msg.seguido:hover .hora-lado { color: var(--suave); }
  .cuerpo { min-width: 0; flex: 1; }
  .cab { display: flex; align-items: baseline; gap: 8px; }
  .autor { font-weight: 600; color: #fff; }
  .bot { background: #5865f2; color: #fff; font-size: 10px; font-weight: 700; padding: 1px 5px; border-radius: 4px; }
  .hora { color: var(--suave); font-size: 12px; }
  .texto { overflow-wrap: anywhere; }
  .texto h1 { font-size: 22px; margin: 6px 0; } .texto h2 { font-size: 19px; margin: 6px 0; } .texto h3 { font-size: 16px; margin: 6px 0; }
  .texto small { display: block; color: var(--suave); font-size: 12.5px; }
  blockquote { margin: 0; padding-left: 10px; border-left: 4px solid #4e5058; }
  code { background: #0006; border-radius: 4px; padding: 1px 5px; font-size: 13px; }
  pre { background: #0007; border: 1px solid var(--linea); border-radius: 6px; padding: 10px; overflow-x: auto; }
  pre code { background: none; padding: 0; }
  .mencion { background: color-mix(in srgb, var(--acento) 18%, transparent); color: var(--acento); border-radius: 4px; padding: 0 3px; font-weight: 500; }
  .spoiler { background: #000; color: transparent; border-radius: 4px; } .spoiler:hover { color: inherit; }
  .caja { margin-top: 6px; max-width: 640px; background: var(--caja); border: 1px solid var(--linea); border-left: 4px solid var(--barra); border-radius: 8px; padding: 12px 14px; }
  .caja .titulo { font-weight: 700; margin-bottom: 4px; }
  .campo { margin-top: 6px; }
  .seccion { display: flex; gap: 14px; justify-content: space-between; }
  .mini { width: 76px; height: 76px; border-radius: 10px; object-fit: cover; flex: none; }
  .galeria img, .imagen { display: block; max-width: 100%; max-height: 360px; border-radius: 8px; margin-top: 6px; }
  hr { border: 0; border-top: 1px solid var(--linea); margin: 10px 0; } hr.grande { margin: 16px 0; }
  .hueco { height: 10px; }
  .botones { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .boton { background: #4e505833; border: 1px solid #4e5058; border-radius: 6px; padding: 4px 12px; font-size: 13.5px; }
  .archivo { display: inline-block; margin-top: 6px; background: var(--panel); border: 1px solid var(--linea); border-radius: 8px; padding: 8px 12px; text-decoration: none; }
  footer { text-align: center; color: var(--suave); font-size: 12px; padding: 0 20px 30px; }
  @media (max-width: 560px) { .cabecera img { width: 56px; height: 56px; } .avatar { width: 34px; height: 34px; } .hora-lado { width: 34px; } }
</style>
</head>
<body>
<header>
  <div class="cabecera">
    ${info.logo ? `<img src="${esc(info.logo)}" alt="">` : ""}
    <div>
      <small>${esc(info.nombre)}</small>
      <h1>${esc(info.tipo.emoji)} ${esc(info.tipo.label)} · #${esc(info.numero)}</h1>
      <p>Transcripción del canal #${esc(channel.name)} · ${mensajes.length} mensajes</p>
    </div>
  </div>
  <div class="datos">
    ${dato("Abierto por", esc(info.abiertoPor))}
    ${dato("Atendido por", esc(info.atendidoPor ?? "—"))}
    ${dato("Cerrado por", esc(info.cerradoPor))}
    ${dato("Abierto", esc(fecha(t.openedAt, tz)))}
    ${dato("Cerrado", esc(fecha(Date.now(), tz)))}
    ${dato("Asunto", esc(info.asunto))}
    ${dato("Resolución", esc(info.resolucion ?? "—"))}
  </div>
</header>
<main>
${filas.join("\n")}
</main>
<footer>${esc(info.nombre)} · transcripción generada al cerrar el ticket</footer>
</body>
</html>
`;
}

/** Descarga las imágenes adjuntas (hasta `maxBytes` en total) y las devuelve como url → data: */
export async function incrustarImagenes(mensajes, maxBytes = 7 * 1024 * 1024) {
  const mapa = new Map();
  let total = 0;
  for (const m of mensajes) {
    for (const a of m.attachments?.values() ?? []) {
      if (!a.contentType?.startsWith("image/") || total + a.size > maxBytes) continue;
      try {
        const buf = Buffer.from(await (await fetch(a.url)).arrayBuffer());
        total += buf.length;
        mapa.set(a.url, `data:${a.contentType};base64,${buf.toString("base64")}`);
      } catch {
        // sin conexión con el CDN: se queda el enlace
      }
    }
  }
  return mapa;
}
