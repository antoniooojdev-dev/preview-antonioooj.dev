// /publicar: tarjeta en #actualizaciones (español) y en #updates (inglés) para un script nuevo, una
// actualización, una modificación, un cambio de precio o un aviso. El comando recoge los datos
// (tipo, script o proyecto, versión, precios, imagen, enlace) y un formulario pide los textos.
// El inglés es opcional: si se deja vacío, #updates lleva el texto en español con etiquetas en inglés.
// Las novedades que deben quedar en el historial de un proyecto siguen yendo con /novedad.

import {
  ActionRowBuilder,
  MessageFlags,
  ModalBuilder,
  PermissionFlagsBits,
  SlashCommandBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";
import config from "../config.js";
import { allProjects, formatChanges } from "../features/projects.js";
import { db } from "../lib/store.js";
import { fail, ok } from "../lib/embeds.js";
import { box, etiqueta, gallery, h1, linkBtn, row, v2 } from "../lib/ui.js";
import { postTypes, projectCategories } from "../servidor/plan.js";
import { SCRIPTS as scripts } from "../lib/catalogo.js";

const pending = new Map(); // userId → datos del comando

const euros = (n) => `${Number(n).toLocaleString("es-ES", { maximumFractionDigits: 2 })} €`;
const ts = (ms, style) => `<t:${Math.floor(ms / 1000)}:${style}>`;

/** Script (scripts-web.json) o proyecto (db.projects) elegido en «nombre»; si no, texto libre */
function sujeto(valor) {
  const s = scripts.find((x) => `script:${x.id}` === valor);
  if (s) return { nombre: s.nombre, emoji: null, categoria: "fivem", portada: s.portada, precio: s.precio, version: s.version ? `v${s.version}` : null };
  const p = db.projects[valor];
  if (p) return { nombre: p.name, emoji: projectCategories[p.category]?.emoji, categoria: p.category, proyecto: p };
  return { nombre: valor };
}

/** Líneas «+ ~ - !» con icono (como /novedad); el resto, tal cual */
const cuerpo = (t) => (t.split("\n").some((l) => /^\s*[+~*!-]\s/.test(l)) ? formatChanges(t) : t);

/** Tarjeta de un idioma */
export function tarjeta(d, lang) {
  const en = lang === "en";
  const tipo = postTypes[d.tipo];
  const cat = projectCategories[d.categoria];
  const titulo = (en && d.tituloEn) || d.titulo;
  const texto = cuerpo((en && d.textoEn) || d.texto);
  const precio =
    d.precioNuevo != null || d.precioAntes != null
      ? `**${en ? "PRICE" : "PRECIO"}** · ${d.precioAntes != null ? `~~${euros(d.precioAntes)}~~  →  ` : ""}**${d.precioNuevo != null ? euros(d.precioNuevo) : "—"}**`
      : null;
  const hilo = d.proyecto && (en ? d.proyecto.threadIdEn : d.proyecto.threadId);
  const botones = [
    d.enlace && linkBtn(en ? "Link" : "Enlace", d.enlace, "🔗"),
    hilo && linkBtn(en ? "View project" : "Ver proyecto", `https://discord.com/channels/${config.ids.guildId}/${hilo}`, "📂"),
  ].filter(Boolean);
  const meta = [d.version && `\`${d.version}\``, ts(d.at, "D"), d.autor && `${en ? "by" : "por"} **${d.autor}**`];
  return v2(
    box([
      d.imagen && gallery(d.imagen),
      etiqueta(`${tipo.emoji} ${en ? tipo.en : tipo.label}`, cat && `${cat.emoji} ${en ? cat.en : cat.label}`, d.ping && `<@&${d.ping}>`),
      h1(titulo),
      d.nombre && `-# ${d.emoji ? `${d.emoji} ` : ""}**${d.nombre}**`,
      "---",
      texto,
      precio && "---",
      precio,
      "---",
      `-# ${meta.filter(Boolean).join("  ·  ")}`,
    ]),
    botones.length ? row(botones) : [],
  );
}

export default {
  data: new SlashCommandBuilder()
    .setName("publicar")
    .setDescription("Publica en #actualizaciones y #updates: script nuevo, actualización, cambio de precio…")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption((o) =>
      o
        .setName("tipo")
        .setDescription("Qué se publica")
        .setRequired(true)
        .addChoices(...Object.entries(postTypes).map(([value, t]) => ({ name: `${t.emoji} ${t.label}`, value }))),
    )
    .addStringOption((o) => o.setName("nombre").setDescription("Script o proyecto (o escribe un nombre)").setAutocomplete(true).setMaxLength(100))
    .addStringOption((o) =>
      o
        .setName("categoria")
        .setDescription("Categoría (avisa a su rol). Por defecto, la del script o proyecto")
        .addChoices(...Object.entries(projectCategories).map(([value, c]) => ({ name: `${c.emoji} ${c.label}`, value }))),
    )
    .addStringOption((o) => o.setName("version").setDescription("Versión (ej. v2.1.0)").setMaxLength(30))
    .addNumberOption((o) => o.setName("precio_antes").setDescription("Precio anterior en € (sale tachado)").setMinValue(0))
    .addNumberOption((o) => o.setName("precio_nuevo").setDescription("Precio nuevo / actual en €").setMinValue(0))
    .addAttachmentOption((o) => o.setName("imagen").setDescription("Imagen (si no, la portada del script si la tiene)"))
    .addStringOption((o) => o.setName("enlace").setDescription("Enlace (tienda, web, vídeo…)").setMaxLength(300))
    .addBooleanOption((o) => o.setName("mencionar").setDescription("Avisar al rol de la categoría (por defecto: sí)")),

  autocomplete(interaction) {
    const q = interaction.options.getFocused().toLowerCase();
    const opciones = [
      ...scripts.map((s) => ({ name: `🎮 ${s.nombre} · script`, value: `script:${s.id}` })),
      ...allProjects().map((p) => ({ name: `${projectCategories[p.category]?.emoji ?? "📂"} ${p.name} · proyecto`, value: p.threadId })),
    ];
    return interaction.respond(opciones.filter((o) => o.name.toLowerCase().includes(q)).slice(0, 25).map((o) => ({ ...o, name: o.name.slice(0, 100) })));
  },

  async execute(interaction) {
    const o = interaction.options;
    const enlace = o.getString("enlace");
    if (enlace && !/^https?:\/\//.test(enlace)) return interaction.reply({ embeds: [fail("El enlace debe empezar por https://")], flags: MessageFlags.Ephemeral });

    const tipo = o.getString("tipo");
    const s = sujeto(o.getString("nombre") ?? "");
    const categoria = o.getString("categoria") ?? s.categoria ?? null;
    let precioAntes = o.getNumber("precio_antes");
    let precioNuevo = o.getNumber("precio_nuevo");
    // script nuevo sin precio escrito: el de su ficha
    if (tipo === "script" && precioNuevo == null && s.precio != null) precioNuevo = s.precio;
    if (tipo === "precio" && precioNuevo == null) {
      return interaction.reply({ embeds: [fail("Un cambio de precio necesita `precio_nuevo` (y mejor también `precio_antes`).")], flags: MessageFlags.Ephemeral });
    }
    const mencionar = o.getBoolean("mencionar") ?? true;

    pending.set(interaction.user.id, {
      tipo,
      nombre: s.nombre || null,
      emoji: s.emoji ?? null,
      proyecto: s.proyecto ?? null,
      categoria,
      version: o.getString("version") ?? (tipo === "script" ? s.version : null) ?? null,
      precioAntes,
      precioNuevo,
      imagen: o.getAttachment("imagen")?.url ?? s.portada ?? null,
      enlace,
      ping: mencionar && categoria ? config.ids.roles[projectCategories[categoria].role] || null : null,
    });

    const t = postTypes[tipo];
    const campo = (id, label, style, { required = true, max = 120, placeholder } = {}) => {
      const i = new TextInputBuilder().setCustomId(id).setLabel(label).setStyle(style).setRequired(required).setMaxLength(max);
      if (placeholder) i.setPlaceholder(placeholder);
      return new ActionRowBuilder().addComponents(i);
    };
    const modal = new ModalBuilder()
      .setCustomId("publicar:enviar")
      .setTitle(`${t.emoji} ${t.label}${s.nombre ? ` · ${s.nombre}` : ""}`.slice(0, 45))
      .addComponents(
        campo("titulo", "Título", TextInputStyle.Short, { placeholder: "Ej: Nueva versión del sistema de policía" }),
        campo("texto", "Texto (las líneas + ~ - salen con icono)", TextInputStyle.Paragraph, {
          max: 3000,
          placeholder: "+ Algo nuevo\n~ Algo mejorado\n- Algo arreglado\nO un texto normal",
        }),
        campo("titulo_en", "Título en inglés (opcional)", TextInputStyle.Short, { required: false }),
        campo("texto_en", "Texto en inglés (opcional)", TextInputStyle.Paragraph, { required: false, max: 3000, placeholder: "Si se deja vacío, #updates lleva el español" }),
      );
    return interaction.showModal(modal);
  },
};

export async function onModal(interaction, action) {
  if (action !== "enviar") return;
  const data = pending.get(interaction.user.id);
  if (!data) return interaction.reply({ embeds: [fail("El formulario ha caducado. Vuelve a usar /publicar.")], flags: MessageFlags.Ephemeral });
  pending.delete(interaction.user.id);
  await interaction.deferReply({ flags: MessageFlags.Ephemeral });

  const get = (id) => interaction.fields.getTextInputValue(id)?.trim() ?? "";
  const d = {
    ...data,
    titulo: get("titulo"),
    texto: get("texto"),
    tituloEn: get("titulo_en"),
    textoEn: get("texto_en"),
    autor: interaction.member.displayName,
    at: Date.now(),
  };

  const hechos = [];
  for (const [lang, id] of [["es", config.channels.news], ["en", config.channels.newsEn]]) {
    const canal = id ? interaction.guild.channels.cache.get(id) : null;
    if (!canal?.isTextBased()) continue;
    const msg = await canal.send({ ...tarjeta(d, lang), allowedMentions: { roles: d.ping ? [d.ping] : [] } });
    if (msg.crosspostable) await msg.crosspost().catch(() => {});
    hechos.push(`${lang === "en" ? "🇬🇧" : "🇪🇸"} ${msg.url}`);
  }
  if (!hechos.length) return interaction.editReply({ embeds: [fail("No encuentro #actualizaciones. Ejecuta `npm run setup`.")] });
  const aviso = !d.textoEn ? "Sin texto en inglés: #updates lleva el de español" : undefined;
  return interaction.editReply({ embeds: [ok(hechos.join("\n"), "Publicado", aviso)] });
}
