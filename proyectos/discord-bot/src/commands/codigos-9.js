// /códigos-9 · registro de códigos 9, todo con las casillas del comando (sin formularios):
//   registrar  implicado citizenid motivo [detalles] → tarjeta «Nuevo código 9 registrado» en el canal
//              y, solo para quien lo registra, la lista de los activos
//   lista      los activos (solo lo ve quien lo pide)
//   modificar  codigo + lo que cambie → se redibuja su tarjeta
//   retirar    codigo motivo → su tarjeta pasa a «Código 9 retirado» (rojo)
// Datos: db.sapd[guild].codigos9.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { bien, cabeceraSapd, colorDe, datos, E, falla, logo, pad, publicar, siguiente, sinPermiso, tarjeta } from "../features/sapd.js";
import { discordTime } from "../lib/duration.js";
import { save } from "../lib/store.js";
import { box, etiqueta, v2Ephemeral } from "../lib/ui.js";

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

/** Tarjeta de un código 9 (nuevo, modificado o retirado) */
function tarjetaCodigo(guild, c) {
  return tarjeta({
    guild,
    tipo: "Código 9",
    numero: c.numero,
    titulo: c.retirado ? "Código 9 retirado" : c.editado ? "Código 9 modificado" : "Nuevo código 9 registrado",
    subtitulo: c.retirado ? `Retirado ${discordTime(c.retirado.at, "f")}` : c.editado ? `Modificado ${discordTime(c.editado.at, "f")}` : null,
    campos: [
      ["Implicado", c.implicado],
      ["CitizenID", c.citizenid ? `\`${c.citizenid}\`` : "—"],
      ["Registrado por", `<@${c.por}>`],
      ["Motivo", c.motivo],
      c.detalles && ["Detalles", c.detalles],
      c.retirado && ["Retirado por", `<@${c.retirado.por}>`],
      c.retirado && ["Motivo de la retirada", c.retirado.motivo],
    ],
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

/** Códigos activos, del más nuevo al más viejo */
const activos = (guildId) => Object.values(datos(guildId).codigos9).filter((c) => !c.retirado).sort((a, b) => b.numero - a.numero);

/** Lista de activos (efímera). `nuevo` = número recién registrado, que sale marcado */
function lista(interaction, nuevo = null) {
  const codigos = activos(interaction.guildId);
  const filas = codigos
    .slice(0, 30)
    .map(
      (c) =>
        `${c.numero === nuevo ? `${E(interaction.guildId, "anadido", "🆕")} ` : ""}**\`#${pad(c.numero)}\`  ${c.implicado}**${c.citizenid ? `  ·  \`${c.citizenid}\`` : ""}\n-# ${c.motivo.slice(0, 120)} · <@${c.por}> · ${discordTime(c.at)}`,
    );
  return v2Ephemeral(
    box(
      [
        cabeceraSapd(
          logo(interaction.guild),
          etiqueta("SAPD", `${codigos.length} activos`),
          nuevo ? "Nuevo código 9 registrado" : "Lista de códigos 9",
          nuevo ? `El **#${pad(nuevo)}** ya está en la lista` : null,
        ),
        "===",
        filas.length ? filas.join("\n\n") : "No hay ningún código 9 activo.",
        codigos.length > 30 && `-# Y ${codigos.length - 30} más.`,
      ],
      colorDe(interaction.guildId, "codigo9Lista"),
    ),
  );
}

const codigoOpcion = (o) => o.setName("codigo").setDescription("Número del código 9").setRequired(true).setAutocomplete(true);

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("códigos-9")
    .setDescription("Registro de códigos 9")
    .addSubcommand((s) =>
      s
        .setName("registrar")
        .setDescription("Registrar un nuevo código 9")
        .addStringOption((o) => o.setName("implicado").setDescription("Nombre del implicado (en el rol)").setRequired(true).setMaxLength(100))
        .addStringOption((o) => o.setName("citizenid").setDescription("CitizenID del implicado").setRequired(true).setMaxLength(50))
        .addStringOption((o) => o.setName("motivo").setDescription("Motivo del código 9").setRequired(true).setMaxLength(1000))
        .addStringOption((o) => o.setName("detalles").setDescription("Vehículo, zona, pruebas…").setMaxLength(1000)),
    )
    .addSubcommand((s) => s.setName("lista").setDescription("Lista de códigos 9 activos"))
    .addSubcommand((s) =>
      s
        .setName("modificar")
        .setDescription("Modificar un código 9 (rellena solo lo que cambie)")
        .addIntegerOption(codigoOpcion)
        .addStringOption((o) => o.setName("implicado").setDescription("Nuevo nombre del implicado").setMaxLength(100))
        .addStringOption((o) => o.setName("citizenid").setDescription("Nuevo CitizenID").setMaxLength(50))
        .addStringOption((o) => o.setName("motivo").setDescription("Nuevo motivo").setMaxLength(1000))
        .addStringOption((o) => o.setName("detalles").setDescription("Nuevos detalles").setMaxLength(1000)),
    )
    .addSubcommand((s) =>
      s
        .setName("retirar")
        .setDescription("Retirar un código 9")
        .addIntegerOption(codigoOpcion)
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
    const op = (n) => interaction.options.getString(n)?.trim() || null;

    if (sub === "lista") return interaction.reply(lista(interaction));

    if (sub === "registrar") {
      const numero = siguiente(interaction.guildId, "codigo9");
      const c = { numero, implicado: op("implicado"), citizenid: op("citizenid"), motivo: op("motivo"), detalles: op("detalles"), por: interaction.user.id, at: Date.now() };
      const msg = await publicar(interaction, "codigos9", tarjetaCodigo(interaction.guild, c));
      c.canal = msg.channelId;
      c.mensaje = msg.id;
      datos(interaction.guildId).codigos9[numero] = c;
      save();
      return interaction.reply(lista(interaction, numero));
    }

    const numero = interaction.options.getInteger("codigo", true);
    const c = datos(interaction.guildId).codigos9[numero];
    if (!c) return no(interaction, `No existe el código 9 **#${pad(numero)}**.`);
    if (c.retirado) return no(interaction, `El código 9 **#${pad(numero)}** ya está retirado.`);

    if (sub === "modificar") {
      const cambios = Object.fromEntries(["implicado", "citizenid", "motivo", "detalles"].map((k) => [k, op(k)]).filter(([, v]) => v));
      if (!Object.keys(cambios).length) return no(interaction, "Rellena al menos una casilla con lo que quieras cambiar.");
      Object.assign(c, cambios, { editado: { por: interaction.user.id, at: Date.now() } });
      save();
      await redibujar(interaction.guild, c);
      return interaction.reply({ embeds: [bien(interaction.guildId, `Código 9 **#${pad(numero)}** modificado.`)], flags: MessageFlags.Ephemeral });
    }

    // retirar
    c.retirado = { por: interaction.user.id, at: Date.now(), motivo: interaction.options.getString("motivo", true) };
    save();
    await redibujar(interaction.guild, c);
    return interaction.reply({ embeds: [bien(interaction.guildId, `Código 9 **#${pad(numero)}** retirado.`)], flags: MessageFlags.Ephemeral });
  },
};
