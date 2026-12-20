// /gestionar-rango · asciende o desciende a un agente un rango: le quita el rol del rango actual y
// le pone el siguiente (o el anterior). Nadie mueve a alguien de su rango o superior ni le sube a
// su rango o más (salvo los mandos: Jefe, SubJefe, Owner, Admin). Tarjeta en el canal de rangos.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { ansi, cfg, colorDe, datos, escalaDeRango, esMando, falla, hecho, rangoDe, registrarConAviso, rolDe, siguiente, sinPermiso } from "../features/sapd.js";
import { save } from "../lib/store.js";

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

// texto fijo del campo «Motivo» (ya no se escribe en el comando)
const MOTIVO = {
  ascenso: "Ascenso concedido por el mando en reconocimiento a su trabajo y compromiso con la SAPD.",
  descenso: "Descenso aplicado por decisión del mando de la SAPD.",
};

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("gestionar-rango")
    .setDescription("Ascender o descender a un agente")
    .addStringOption((o) =>
      o
        .setName("accion")
        .setDescription("Qué hacer")
        .setRequired(true)
        .addChoices({ name: "Ascender", value: "ascender" }, { name: "Descender", value: "descender" }),
    )
    .addUserOption((o) => o.setName("agente").setDescription("Agente").setRequired(true)),

  async execute(interaction) {
    if (await sinPermiso(interaction, "rango")) return;
    const accion = interaction.options.getString("accion", true);
    const agente = interaction.options.getMember("agente");
    if (!agente) return no(interaction, "Ese usuario no está en el servidor.");
    if (agente.id === interaction.user.id && !esMando(interaction.member)) return no(interaction, "No puedes cambiar tu propio rango.");

    const { guild } = interaction;
    const rangos = cfg(guild.id).rangos;
    const actual = rangoDe(agente);
    const nuevo = accion === "ascender" ? actual + 1 : actual - 1;
    if (accion === "descender" && actual < 0) return no(interaction, `<@${agente.id}> no tiene ningún rango.`);
    if (nuevo < 0) return no(interaction, `<@${agente.id}> ya es **${rangos[0]}**, el rango más bajo. Para quitarle el rango, hazlo a mano.`);
    if (nuevo >= rangos.length) return no(interaction, `<@${agente.id}> ya tiene el rango más alto.`);

    if (!esMando(interaction.member)) {
      const mio = rangoDe(interaction.member);
      if (actual >= mio) return no(interaction, "Solo puedes gestionar a agentes de un rango inferior al tuyo.");
      if (nuevo >= mio) return no(interaction, "No puedes ascender a nadie a tu rango ni por encima.");
    }

    const rolNuevo = rolDe(guild, rangos[nuevo]);
    const rolActual = actual >= 0 ? rolDe(guild, rangos[actual]) : null;
    if (!rolNuevo) return no(interaction, `No existe el rol **${rangos[nuevo]}** en el servidor.`);
    for (const r of [rolNuevo, rolActual].filter(Boolean)) {
      if (!r.editable) return no(interaction, `No puedo dar ni quitar el rol **${r.name}**: el rol del bot tiene que estar por encima de los rangos.`);
    }

    // escala: si cambia, se cambia también su rol (si existe)
    const escAntes = actual >= 0 ? escalaDeRango(guild.id, actual) : null;
    const escDespues = escalaDeRango(guild.id, nuevo);
    const motivoAudit = `/gestionar-rango por ${interaction.user.tag}`;
    await agente.roles.add(rolNuevo, motivoAudit);
    if (rolActual) await agente.roles.remove(rolActual, motivoAudit);
    if (escAntes?.id !== escDespues?.id) {
      const a = escAntes && rolDe(guild, escAntes.nombre);
      const b = escDespues && rolDe(guild, escDespues.nombre);
      if (a?.editable) await agente.roles.remove(a, motivoAudit).catch(() => {});
      if (b?.editable) await agente.roles.add(b, motivoAudit).catch(() => {});
    }

    const sube = accion === "ascender";
    const numero = siguiente(guild.id, "rango");
    const motivo = sube ? MOTIVO.ascenso : MOTIVO.descenso;
    const card = {
      cabecera: "Comunicados SAPD",
      tipo: sube ? "Ascenso" : "Descenso",
      numero,
      titulo: sube ? "Ascenso" : "Descenso",
      subtitulo: escAntes?.id !== escDespues?.id && escDespues ? `Pasa a la ${escDespues.nombre}` : null,
      campos: [
        ["Agente", `<@${agente.id}>`],
        [sube ? "Ascendido por" : "Descendido por", `<@${interaction.user.id}>`],
        // rango anterior en gris → nuevo en verde (asciende) o rojo (desciende)
        ["Rango", ansi([actual >= 0 ? rangos[actual] : "Sin rango", "gris"], [sube ? "  ▲  " : "  ▼  ", sube ? "verde" : "rojo", true], [rangos[nuevo], sube ? "verde" : "rojo", true])],
        ["Motivo", motivo],
      ],
      por: interaction.user.id,
      at: Date.now(),
      color: colorDe(guild.id, sube ? "ascenso" : "descenso"),
    };
    const msg = await registrarConAviso(interaction, "rangos", `rango-${numero}`, card, agente.user);
    datos(guild.id).rangos.push({ agente: agente.id, de: actual, a: nuevo, motivo, por: interaction.user.id, at: Date.now() });
    save();
    return hecho(interaction, `<@${agente.id}> ahora es **${rangos[nuevo]}**.`, msg);
  },
};
