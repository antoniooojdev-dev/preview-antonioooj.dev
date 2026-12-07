// ─────────────────────────────────────────────────────────────
//  Reproductor de vídeo con controles propios, al estilo de YouTube, para los vídeos de los
//  scripts FiveM (CabeceraFicha.astro y FichaScript.astro). Se monta solo en cada
//  <video data-reproductor>. Calidades: data-calidades='[{"q":"720p","src":"…"},{"q":"480p","src":"…"}]'
//  (la primera es la que se carga). Sin data-calidades, el menú de calidad enseña solo la del vídeo.
//
//  Controles: reproducir/pausa, barra para saltar (con lo cargado y vista previa del tiempo),
//  volumen, tiempo, ajustes (velocidad 0,25×–2× y calidad), imagen en imagen y pantalla completa.
//  Teclado (con el reproductor enfocado): espacio/K pausa, J/L ±10 s, ←/→ ±5 s, ↑/↓ volumen,
//  M silencio, F pantalla completa, I imagen en imagen, Mayús+. / Mayús+, velocidad, 0–9 saltar al 0–90 %.
//  Doble clic: pantalla completa.
// ─────────────────────────────────────────────────────────────

import { tr } from "@/scripts/i18n";
import "@/styles/reproductor.css";

type Calidad = { q: string; src: string };

const VELOCIDADES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

const ICO = {
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  pausa: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>',
  vol: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  mudo: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  ajustes: '<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 13.5l1.6 1.2-1.8 3.1-1.9-.7a7.4 7.4 0 0 1-1.9 1.1l-.3 2h-3.6l-.3-2a7.4 7.4 0 0 1-1.9-1.1l-1.9.7-1.8-3.1 1.6-1.2a7.6 7.6 0 0 1 0-2.9L3.2 9.3 5 6.2l1.9.7a7.4 7.4 0 0 1 1.9-1.1l.3-2h3.6l.3 2a7.4 7.4 0 0 1 1.9 1.1l1.9-.7 1.8 3.1-1.6 1.2a7.6 7.6 0 0 1 0 2.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  pip: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="12" y="11.5" width="7" height="5.5" rx="1" fill="currentColor"/>',
  grande: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  pequeño: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  atras: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  adelante: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
};
const svg = (d: string, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${d}</svg>`;

const hhmm = (s: number) => {
  if (!Number.isFinite(s)) s = 0;
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60);
  return `${m}:${String(ss).padStart(2, "0")}`;
};
const veloTexto = (v: number) => (v === 1 ? tr("Normal") : `${String(v).replace(".", ",")}×`);

export function montarReproductor(v: HTMLVideoElement) {
  if (v.dataset.montado) return;
  v.dataset.montado = "1";

  let calidades: Calidad[] = [];
  try {
    calidades = JSON.parse(v.dataset.calidades || "[]");
  } catch {}
  if (!calidades.length) calidades = [{ q: v.dataset.calidad || "720p", src: v.currentSrc || v.getAttribute("src") || "" }];
  let calidad = 0;

  // ── estructura ──
  const caja = document.createElement("div");
  caja.className = "rp";
  caja.tabIndex = 0;
  caja.setAttribute("role", "region");
  caja.setAttribute("aria-label", tr("Reproductor de vídeo"));
  v.replaceWith(caja);
  caja.append(v);
  v.controls = false;
  v.removeAttribute("controls");

  caja.insertAdjacentHTML(
    "beforeend",
    `<button type="button" class="rp-centro" data-rp="centro">${svg(ICO.play, 28)}</button>
     <span class="rp-aviso" data-rp="aviso" aria-hidden="true"></span>
     <div class="rp-ctrl" data-rp="ctrl">
       <div class="rp-linea" data-rp="linea" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
         <span class="rp-linea__cargado" data-rp="cargado"></span>
         <span class="rp-linea__hover" data-rp="hoverbar"></span>
         <span class="rp-linea__visto" data-rp="visto"></span>
         <span class="rp-linea__bola" data-rp="bola"></span>
         <span class="rp-linea__tip" data-rp="tip">0:00</span>
       </div>
       <div class="rp-fila">
         <button type="button" class="rp-b" data-rp="play">${svg(ICO.play)}</button>
         <div class="rp-vol">
           <button type="button" class="rp-b" data-rp="mudo">${svg(ICO.mudo)}</button>
           <input type="range" min="0" max="1" step="0.05" value="1" data-rp="volumen" />
         </div>
         <span class="rp-tiempo"><span data-rp="t">0:00</span> / <span data-rp="dur">0:00</span></span>
         <span class="rp-hueco"></span>
         <span class="rp-velo-chip" data-rp="velochip" hidden></span>
         <div class="rp-menu-caja">
           <button type="button" class="rp-b rp-b--ajustes" data-rp="ajustes" aria-haspopup="true" aria-expanded="false">${svg(ICO.ajustes)}<span class="rp-hd" data-rp="hd"></span></button>
           <div class="rp-menu" data-rp="menu" hidden>
             <div class="rp-menu__p" data-pagina="inicio">
               <button type="button" class="rp-op" data-ir="velocidad"><span>${tr("Velocidad")}</span><b data-rp="velotxt"></b>${svg(ICO.adelante, 14)}</button>
               <button type="button" class="rp-op" data-ir="calidad"><span>${tr("Calidad")}</span><b data-rp="caltxt"></b>${svg(ICO.adelante, 14)}</button>
             </div>
             <div class="rp-menu__p" data-pagina="velocidad" hidden>
               <button type="button" class="rp-op rp-op--volver" data-ir="inicio">${svg(ICO.atras, 14)}<span>${tr("Velocidad")}</span></button>
               ${VELOCIDADES.map((x) => `<button type="button" class="rp-op rp-op--radio" data-velo="${x}" role="menuitemradio"><span>${veloTexto(x)}</span></button>`).join("")}
             </div>
             <div class="rp-menu__p" data-pagina="calidad" hidden>
               <button type="button" class="rp-op rp-op--volver" data-ir="inicio">${svg(ICO.atras, 14)}<span>${tr("Calidad")}</span></button>
               ${calidades.map((c, i) => `<button type="button" class="rp-op rp-op--radio" data-cal="${i}" role="menuitemradio"><span>${c.q}</span>${parseInt(c.q) >= 720 ? '<sup class="rp-sup">HD</sup>' : ""}</button>`).join("")}
             </div>
           </div>
         </div>
         <button type="button" class="rp-b" data-rp="pip">${svg(ICO.pip)}</button>
         <button type="button" class="rp-b" data-rp="grande">${svg(ICO.grande)}</button>
       </div>
     </div>`,
  );

  const $ = <T extends HTMLElement = HTMLElement>(k: string) => caja.querySelector<T>(`[data-rp="${k}"]`)!;
  const bPlay = $<HTMLButtonElement>("play");
  const bCentro = $<HTMLButtonElement>("centro");
  const bMudo = $<HTMLButtonElement>("mudo");
  const volumen = $<HTMLInputElement>("volumen");
  const bAjustes = $<HTMLButtonElement>("ajustes");
  const menu = $("menu");
  const bPip = $<HTMLButtonElement>("pip");
  const bGrande = $<HTMLButtonElement>("grande");
  const linea = $("linea");
  const aviso = $("aviso");

  // etiquetas (también como «title», para el texto que sale al pasar el ratón)
  const etiqueta = (b: HTMLElement, t: string) => {
    b.setAttribute("aria-label", t);
    b.title = t;
  };
  etiqueta(bAjustes, tr("Configuración"));
  etiqueta(bPip, tr("Imagen en imagen") + " (i)");
  linea.setAttribute("aria-label", tr("Barra de progreso"));
  volumen.setAttribute("aria-label", tr("Volumen"));
  if (!document.pictureInPictureEnabled || (v as HTMLVideoElement & { disablePictureInPicture?: boolean }).disablePictureInPicture) bPip.hidden = true;

  // ── estado ──
  const pintarPlay = () => {
    const parado = v.paused || v.ended;
    bPlay.innerHTML = svg(parado ? ICO.play : ICO.pausa);
    etiqueta(bPlay, (parado ? tr("Reproducir") : tr("Pausa")) + " (k)");
    caja.classList.toggle("is-pausa", parado);
    bCentro.setAttribute("aria-label", tr("Reproducir"));
  };
  const pintarVol = () => {
    const mudo = v.muted || v.volume === 0;
    bMudo.innerHTML = svg(mudo ? ICO.mudo : ICO.vol);
    etiqueta(bMudo, (mudo ? tr("Activar sonido") : tr("Silenciar")) + " (m)");
    volumen.value = String(mudo ? 0 : v.volume);
    volumen.style.setProperty("--p", `${(mudo ? 0 : v.volume) * 100}%`);
  };
  const pintarTiempo = () => {
    const d = v.duration || 0;
    const p = d ? v.currentTime / d : 0;
    $("t").textContent = hhmm(v.currentTime);
    $("dur").textContent = hhmm(d);
    $("visto").style.transform = `scaleX(${p})`;
    $("bola").style.left = `${p * 100}%`;
    linea.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    linea.setAttribute("aria-valuetext", `${hhmm(v.currentTime)} / ${hhmm(d)}`);
    if (v.buffered.length && d) $("cargado").style.transform = `scaleX(${v.buffered.end(v.buffered.length - 1) / d})`;
  };
  const pintarAjustes = () => {
    $("velotxt").textContent = veloTexto(v.playbackRate);
    $("caltxt").textContent = calidades[calidad].q;
    $("hd").textContent = parseInt(calidades[calidad].q) >= 720 ? "HD" : "";
    const chip = $("velochip");
    chip.hidden = v.playbackRate === 1;
    chip.textContent = `${String(v.playbackRate).replace(".", ",")}×`;
    menu.querySelectorAll<HTMLElement>("[data-velo]").forEach((b) => b.setAttribute("aria-checked", String(Number(b.dataset.velo) === v.playbackRate)));
    menu.querySelectorAll<HTMLElement>("[data-cal]").forEach((b) => b.setAttribute("aria-checked", String(Number(b.dataset.cal) === calidad)));
  };
  const pintarGrande = () => {
    const g = document.fullscreenElement === caja;
    bGrande.innerHTML = svg(g ? ICO.pequeño : ICO.grande);
    etiqueta(bGrande, (g ? tr("Salir de pantalla completa") : tr("Pantalla completa")) + " (f)");
    caja.classList.toggle("is-grande", g);
  };

  // icono que aparece y se desvanece en el centro al usar el teclado o hacer clic
  const avisar = (html: string) => {
    aviso.innerHTML = html;
    aviso.classList.remove("is-on");
    void aviso.offsetWidth;
    aviso.classList.add("is-on");
  };

  // ── acciones ──
  // la primera vez que alguien lo toca, el vídeo deja de ser una vista previa: se queda quieto
  // (sin bucle) y la ficha deja de pasarlo sola (CabeceraFicha mira data-usuario)
  const tocado = () => {
    if (caja.dataset.usuario) return;
    caja.dataset.usuario = "1";
    v.dataset.usuario = "1";
    v.loop = false;
    caja.dispatchEvent(new CustomEvent("rp:usuario", { bubbles: true }));
  };
  const alternar = () => {
    tocado();
    if (v.paused || v.ended) {
      v.play().catch(() => {});
      avisar(svg(ICO.play, 26));
    } else {
      v.pause();
      avisar(svg(ICO.pausa, 26));
    }
  };
  const saltar = (s: number) => {
    tocado();
    v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + s));
    avisar(`<b>${s > 0 ? "+" : "−"}${Math.abs(s)} s</b>`);
  };
  const ponerVelocidad = (x: number) => {
    tocado();
    v.playbackRate = x;
    v.defaultPlaybackRate = x;
    pintarAjustes();
    avisar(`<b>${String(x).replace(".", ",")}×</b>`);
  };
  const ponerCalidad = (i: number) => {
    if (i === calidad) return;
    tocado();
    const t = v.currentTime;
    const seguia = !v.paused;
    const vel = v.playbackRate;
    calidad = i;
    v.src = calidades[i].src;
    v.addEventListener(
      "loadedmetadata",
      () => {
        v.currentTime = t;
        v.playbackRate = vel;
        if (seguia) v.play().catch(() => {});
      },
      { once: true },
    );
    v.load();
    pintarAjustes();
    avisar(`<b>${calidades[i].q}</b>`);
  };
  const ponerGrande = async () => {
    tocado();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (caja.requestFullscreen) await caja.requestFullscreen();
      // iPhone: solo deja pantalla completa en el propio vídeo
      else (v as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.();
    } catch {}
  };
  const ponerPip = async () => {
    tocado();
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await v.requestPictureInPicture();
    } catch {}
  };
  const ponerVolumen = (x: number) => {
    v.volume = Math.max(0, Math.min(1, x));
    v.muted = v.volume === 0;
    pintarVol();
  };

  // ── menú de ajustes ──
  const pagina = (id: string) => menu.querySelectorAll<HTMLElement>("[data-pagina]").forEach((p) => (p.hidden = p.dataset.pagina !== id));
  const abrirMenu = (si: boolean) => {
    menu.hidden = !si;
    bAjustes.setAttribute("aria-expanded", String(si));
    bAjustes.classList.toggle("is-on", si);
    caja.classList.toggle("is-menu", si);
    if (si) pagina("inicio");
  };
  bAjustes.addEventListener("click", (e) => {
    e.stopPropagation();
    tocado();
    abrirMenu(!!menu.hidden);
  });
  menu.addEventListener("click", (e) => {
    e.stopPropagation();
    const b = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!b) return;
    if (b.dataset.ir) pagina(b.dataset.ir);
    else if (b.dataset.velo) {
      ponerVelocidad(Number(b.dataset.velo));
      abrirMenu(false);
    } else if (b.dataset.cal) {
      ponerCalidad(Number(b.dataset.cal));
      abrirMenu(false);
    }
  });
  document.addEventListener("click", (e) => {
    if (!menu.hidden && !caja.contains(e.target as Node)) abrirMenu(false);
  });

  // ── barra de tiempo: clic y arrastrar ──
  const aTiempo = (x: number) => {
    const r = linea.getBoundingClientRect();
    return Math.max(0, Math.min(1, (x - r.left) / r.width)) * (v.duration || 0);
  };
  let arrastrando = false;
  linea.addEventListener("pointerdown", (e) => {
    tocado();
    arrastrando = true;
    linea.setPointerCapture(e.pointerId);
    caja.classList.add("is-arrastre");
    v.currentTime = aTiempo(e.clientX);
  });
  linea.addEventListener("pointermove", (e) => {
    const r = linea.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    $("hoverbar").style.transform = `scaleX(${p})`;
    const tip = $("tip");
    tip.textContent = hhmm(p * (v.duration || 0));
    tip.style.left = `clamp(1.5rem, ${p * 100}%, calc(100% - 1.5rem))`;
    if (arrastrando) v.currentTime = aTiempo(e.clientX);
  });
  const soltar = () => {
    arrastrando = false;
    caja.classList.remove("is-arrastre");
  };
  linea.addEventListener("pointerup", soltar);
  linea.addEventListener("pointercancel", soltar);
  linea.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      saltar(e.key === "ArrowLeft" ? -5 : 5);
    }
  });

  // ── botones ──
  bPlay.addEventListener("click", alternar);
  bCentro.addEventListener("click", alternar);
  bMudo.addEventListener("click", () => {
    tocado();
    if (v.muted || v.volume === 0) {
      v.muted = false;
      if (v.volume === 0) v.volume = 1;
    } else v.muted = true;
    pintarVol();
  });
  volumen.addEventListener("input", () => {
    tocado();
    ponerVolumen(Number(volumen.value));
  });
  bPip.addEventListener("click", ponerPip);
  bGrande.addEventListener("click", ponerGrande);

  // clic en la imagen: pausa; doble clic: pantalla completa (el clic simple espera un poco)
  let clicT = 0;
  v.addEventListener("click", () => {
    if (!menu.hidden) return abrirMenu(false);
    clearTimeout(clicT);
    clicT = window.setTimeout(alternar, 220);
  });
  v.addEventListener("dblclick", () => {
    clearTimeout(clicT);
    ponerGrande();
  });

  // ── teclado ──
  caja.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if ((e.target as HTMLElement).tagName === "INPUT" && e.key.startsWith("Arrow")) return;
    const k = e.key.toLowerCase();
    let hecho = true;
    if (k === " " || k === "k") {
      if ((e.target as HTMLElement).tagName === "BUTTON" && k === " ") return;
      alternar();
    } else if (k === "j") saltar(-10);
    else if (k === "l") saltar(10);
    else if (e.key === "ArrowLeft") saltar(-5);
    else if (e.key === "ArrowRight") saltar(5);
    else if (e.key === "ArrowUp") {
      ponerVolumen(v.volume + 0.1);
      v.muted = false;
      pintarVol();
      avisar(`<b>${Math.round(v.volume * 100)} %</b>`);
    } else if (e.key === "ArrowDown") {
      ponerVolumen(v.volume - 0.1);
      avisar(`<b>${Math.round(v.volume * 100)} %</b>`);
    } else if (k === "m") bMudo.click();
    else if (k === "f") ponerGrande();
    else if (k === "i") ponerPip();
    else if (e.key === ">" || (e.shiftKey && k === ".")) ponerVelocidad(VELOCIDADES[Math.min(VELOCIDADES.length - 1, VELOCIDADES.indexOf(v.playbackRate) + 1)] ?? 1);
    else if (e.key === "<" || (e.shiftKey && k === ",")) ponerVelocidad(VELOCIDADES[Math.max(0, VELOCIDADES.indexOf(v.playbackRate) - 1)] ?? 1);
    else if (/^[0-9]$/.test(k) && v.duration) {
      tocado();
      v.currentTime = (Number(k) / 10) * v.duration;
    } else if (e.key === "Escape" && !menu.hidden) abrirMenu(false);
    else hecho = false;
    if (hecho) e.preventDefault();
  });

  // ── los controles se esconden solos mientras se reproduce y no mueves el ratón ──
  let quieto = 0;
  const despertar = () => {
    caja.classList.add("is-activo");
    clearTimeout(quieto);
    quieto = window.setTimeout(() => {
      if (!v.paused && menu.hidden && !arrastrando) caja.classList.remove("is-activo");
    }, 2600);
  };
  caja.addEventListener("pointermove", despertar);
  caja.addEventListener("pointerdown", despertar);
  caja.addEventListener("focusin", despertar);
  caja.addEventListener("pointerleave", () => {
    if (!v.paused && menu.hidden) caja.classList.remove("is-activo");
  });

  // ── eventos del vídeo ──
  v.addEventListener("play", pintarPlay);
  v.addEventListener("pause", pintarPlay);
  v.addEventListener("ended", pintarPlay);
  v.addEventListener("timeupdate", pintarTiempo);
  v.addEventListener("progress", pintarTiempo);
  v.addEventListener("loadedmetadata", pintarTiempo);
  v.addEventListener("durationchange", pintarTiempo);
  v.addEventListener("volumechange", pintarVol);
  v.addEventListener("ratechange", pintarAjustes);
  v.addEventListener("waiting", () => caja.classList.add("is-cargando"));
  v.addEventListener("playing", () => caja.classList.remove("is-cargando"));
  v.addEventListener("canplay", () => caja.classList.remove("is-cargando"));
  document.addEventListener("fullscreenchange", pintarGrande);
  window.addEventListener("aj:idioma", () => {
    pintarPlay();
    pintarVol();
    pintarAjustes();
    pintarGrande();
  });

  pintarPlay();
  pintarVol();
  pintarTiempo();
  pintarAjustes();
  pintarGrande();
}

export function montarReproductores(raiz: ParentNode = document) {
  raiz.querySelectorAll<HTMLVideoElement>("video[data-reproductor]").forEach(montarReproductor);
}
