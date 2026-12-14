// /códigos-9 · registro de códigos 9: registrar uno nuevo (formulario), ver la lista, modificar
// uno (formulario con lo que tenía) o retirarlo (con motivo). Cada código tiene su tarjeta en el
// canal de códigos 9, que se edita al modificarlo o retirarlo. Datos: db.sapd[guild].codigos9.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { colorDe, datos, entrada, hecho, logo, modal, pad, publicar, puede, registrarModal, siguiente, sinPermiso, tarjeta } from "../features/sapd.js";
import { discordTime } from "../lib/duration.js";
import { fail } from "../lib/embeds.js";
import { save } from "../lib/store.js";
import { box, etiqueta, h1, v2Ephemeral, withThumb } from "../lib/ui.js";

const no = (interaction, texto) => interaction.reply({ embeds: [fail(texto)], flags: MessageFlags.Ephemeral });

/** Tarjeta de un código 9 (activo o retirado) */
function tarjetaCodigo(guild, c) {
  return tarjeta({
    guild,
    tipo: "Código 9",
    numero: c.numero,
    titulo: c.retirado ? "Código 9 · Retirado" : "Código 9",
    subtitulo: c.retirado ? `Retirado por <@${c.retirado.por}> · ${discordTime(c.retirado.at, "f")}` : c.editado ? `Modificado ${discordTime(c.editado.at)}` : null,
    campos: [
      ["Implicado", c.implicado],
      ["CitizenID", c.citizenid ? `\`${c.citizenid}\`` : "—"],
      ["Motivo", c.motivo],
      c.detalles && ["Detalles", c.detalles],
      c.retirado && ["Motivo de la retirada", c.retirado.motivo],
    ],
    por: c.por,
    at: c.at,
    color: colorDe(guild.id, c.retirado ? "codigo9Retirado" : "codigo9"),
  });
}

/** Vuelve a dibujar la tarjeta del código en su mensaje */
async function redibujar(guild, c) {
  if (!c.canal || !c.mensaje) return;
  const ch = guild.channels.cache.get(c.canal);
  await ch?.messages.edit(c.mensaje, { ...tarjetaCodigo(guild, c), allowedMentions: { parse: [] } }).catch(() => {});
}

const campos = (c = {}) => [
  entrada("implicado", "Implicado (nombre en el rol)", { max: 100, valor: c.implicado }),
  entrada("citizenid", "CitizenID del implicado", { max: 50, valor: c.citizenid, placeholder: "Ej.: ABC12345" }),
  entrada("motivo", "Motivo del código 9", { largo: true, max: 1000, valor: c.motivo }),
  entrada("detalles", "Detalles (vehículo, zona, pruebas…)", { largo: true, max: 1000, valor: c.detalles, requerido: false }),
];

// formulario «registrar»
registrarModal("c9nuevo", async (interaction) => {
  if (!puede(interaction.member, "codigo9")) return no(interaction, "No tienes permiso para registrar códigos 9.");
  const v = (id) => interaction.fields.getTextInputValue(id)?.trim() || null;
  const numero = siguiente(interaction.guildId, "codigo9");
  const c = { numero, implicado: v("implicado"), citizenid: v("citizenid"), motivo: v("motivo"), detalles: v("detalles"), por: interaction.user.id, at: Date.now() };
  const msg = await publicar(interaction, "codigos9", tarjetaCodigo(interaction.guild, c));
  c.canal = msg.channelId;
  c.mensaje = msg.id;
  datos(interaction.guildId).codigos9[numero] = c;
  save();
  return hecho(interaction, `Código 9 **#${pad(numero)}** registrado.`, msg);
});

// formulario «modificar»
registrarModal("c9editar", async (interaction, numero) => {
  if (!puede(interaction.member, "codigo9")) return no(interaction, "No tienes permiso para modificar códigos 9.");
  const c = datos(interaction.guildId).codigos9[numero];
  if (!c || c.retirado) return no(interaction, "Ese código 9 ya no está activo.");
  const v = (id) => interaction.fields.getTextInputValue(id)?.trim() || null;
  Object.assign(c, { implicado: v("implicado"), citizenid: v("citizenid"), motivo: v("motivo"), detalles: v("detalles"), editado: { por: interaction.user.id, at: Date.now() } });
  save();
  await redibujar(interaction.guild, c);
  return hecho(interaction, `Código 9 **#${pad(c.numero)}** modificado.`);
});

/** Lista de códigos activos para autocompletar */
const activos = (guildId) => Object.values(datos(guildId).codigos9).filter((c) => !c.retirado).sort((a, b) => b.numero - a.numero);

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("códigos-9")
    .setDescription("Registro de códigos 9")
    .addSubcommand((s) => s.setName("registrar").setDescription("Registrar un nuevo código 9"))
    .addSubcommand((s) => s.setName("lista").setDescription("Lista de códigos 9 activos"))
    .addSubcommand((s) =>
      s
        .setName("modificar")
        .setDescription("Modificar un código 9")
        .addIntegerOption((o) => o.setName("codigo").setDescription("Número del código 9").setRequired(true).setAutocomplete(true)),
    )
    .addSubcommand((s) =>
      s
        .setName("retirar")
        .setDescription("Retirar un código 9")
        .addIntegerOption((o) => o.setName("codigo").setDescription("Número del código 9").setRequired(true).setAutocomplete(true))
        .addStringOption((o) => o.setName("motivo").setDescription("Por qué se retira").setRequired(true).setMaxLength(500)),
    ),

  async autocomplete(interaction) {
    const q = String(interaction.options.getFocused() ?? "").toLowerCase();
    return interaction.respond(
      activos(interaction.guildId)
        .filter((c) => !q || String(c.numero).includes(q) || c.implicado.toLowerCase().includes(q) || String(c.citizenid ?? "").toLowerCase().includes(q))
        .slice(0, 25)
        .map((c) => ({ name: `#${pad(c.numero)} · ${c.implicado}${c.citizenid ? ` (${c.citizenid})` : ""} · ${c.motivo}`.slice(0, 100), value: c.numero })),
    );
  },

  async execute(interaction) {
    if (await sinPermiso(interaction, "codigo9")) return;
    const sub = interaction.options.getSubcommand();

    if (sub === "registrar") return interaction.showModal(modal("sapd:c9nuevo", "Nuevo código 9", ...campos()));

    if (sub === "lista") {
      const lista = activos(interaction.guildId);
      const cabecera = [etiqueta("SAPD", `${lista.length} activos`), h1("Códigos 9")];
      const url = logo(interaction.guild);
      const filas = lista.slice(0, 30).map((c) => `**\`#${pad(c.numero)}\`  ${c.implicado}**${c.citizenid ? `  ·  \`${c.citizenid}\`` : ""}\n-# ${c.motivo.slice(0, 120)} · <@${c.por}> · ${discordTime(c.at)}`);
      return interaction.reply(
        v2Ephemeral(
          box(
            [
              url ? withThumb(url, ...cabecera) : cabecera,
              "===",
              filas.length ? filas.join("\n\n") : "No hay ningún código 9 activo.",
              lista.length > 30 && `-# Y ${lista.length - 30} más.`,
            ],
            colorDe(interaction.guildId, "codigo9Lista"),
          ),
        ),
      );
    }

    const numero = interaction.options.getInteger("codigo", true);
    const c = datos(interaction.guildId).codigos9[numero];
    if (!c) return no(interaction, `No existe el código 9 **#${pad(numero)}**.`);
    if (c.retirado) return no(interaction, `El código 9 **#${pad(numero)}** ya está retirado.`);

    if (sub === "modificar") return interaction.showModal(modal(`sapd:c9editar:${numero}`, `Modificar código 9 #${pad(numero)}`, ...campos(c)));

    // retirar
    c.retirado = { por: interaction.user.id, at: Date.now(), motivo: interaction.options.getString("motivo", true) };
    save();
    await redibujar(interaction.guild, c);
    return hecho(interaction, `Código 9 **#${pad(numero)}** retirado.`);
  },
};
