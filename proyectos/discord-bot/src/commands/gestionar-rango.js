// /gestionar-rango agente rango-actual rango-proximo · cambia el rango de un agente: le quita los roles
// de rango que tenga y le pone el de rango-proximo (asciende o desciende según cuál sea mayor; puede
// saltar varios). rango-actual es el que sale en la tarjeta (así sale bien aunque no tenga el rol). Nadie mueve a alguien de su rango o superior ni le sube a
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

/** Autocompletar de rangos (valor = posición; «Sin rango» = -1 solo en rango-actual) */
function autocomplete(interaction) {
  const foco = interaction.options.getFocused(true);
  const q = String(foco.value ?? "").toLowerCase();
  const lista = (cfg(interaction.guildId)?.rangos ?? []).map((r, i) => ({ name: r, value: String(i) }));
  if (foco.name === "rango-actual") lista.unshift({ name: "Sin rango", value: "-1" });
  return interaction.respond(lista.filter((x) => !q || x.name.toLowerCase().includes(q)).slice(0, 25));
}

/** Posición elegida (también si se escribe el nombre a mano) o null */
function leerRango(guildId, valor, { sinRango = false } = {}) {
  const rangos = cfg(guildId)?.rangos ?? [];
  if (sinRango && (valor === "-1" || /^sin rango$/i.test(valor))) return -1;
  if (/^\d+$/.test(valor) && Number(valor) < rangos.length) return Number(valor);
  const i = rangos.findIndex((r) => r.toLowerCase() === String(valor).trim().toLowerCase());
  return i >= 0 ? i : null;
}

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("gestionar-rango")
    .setDescription("Ascender o descender a un agente")
    .addUserOption((o) => o.setName("agente").setDescription("Agente").setRequired(true))
    .addStringOption((o) => o.setName("rango-actual").setDescription("Rango que tiene ahora").setRequired(true).setAutocomplete(true))
    .addStringOption((o) => o.setName("rango-proximo").setDescription("Rango al que pasa").setRequired(true).setAutocomplete(true)),

  autocomplete,

  async execute(interaction) {
    if (await sinPermiso(interaction, "rango")) return;
    const agente = interaction.options.getMember("agente");
    if (!agente) return no(interaction, "Ese usuario no está en el servidor.");
    if (agente.id === interaction.user.id && !esMando(interaction.member)) return no(interaction, "No puedes cambiar tu propio rango.");

    const { guild } = interaction;
    const rangos = cfg(guild.id).rangos;
    const actual = leerRango(guild.id, interaction.options.getString("rango-actual", true), { sinRango: true });
    const nuevo = leerRango(guild.id, interaction.options.getString("rango-proximo", true));
    if (actual === null || nuevo === null) return no(interaction, "Elige los rangos de la lista.");
    if (actual === nuevo) return no(interaction, "El rango actual y el próximo son el mismo.");
    const sube = nuevo > actual;

    if (!esMando(interaction.member)) {
      const mio = rangoDe(interaction.member);
      if (Math.max(actual, rangoDe(agente)) >= mio) return no(interaction, "Solo puedes gestionar a agentes de un rango inferior al tuyo.");
      if (nuevo >= mio) return no(interaction, "No puedes ascender a nadie a tu rango ni por encima.");
    }

    const rolNuevo = rolDe(guild, rangos[nuevo]);
    if (!rolNuevo) return no(interaction, `No existe el rol **${rangos[nuevo]}** en el servidor.`);
    // todos los roles de rango que tenga (menos el nuevo) se quitan
    const quitar = rangos.map((r) => rolDe(guild, r)).filter((r) => r && r.id !== rolNuevo.id && agente.roles.cache.has(r.id));
    for (const r of [rolNuevo, ...quitar]) {
      if (!r.editable) return no(interaction, `No puedo dar ni quitar el rol **${r.name}**: el rol del bot tiene que estar por encima de los rangos.`);
    }

    // escala: si cambia, se cambia también su rol (si existe)
    const escAntes = actual >= 0 ? escalaDeRango(guild.id, actual) : null;
    const escDespues = escalaDeRango(guild.id, nuevo);
    const motivoAudit = `/gestionar-rango por ${interaction.user.tag}`;
    await agente.roles.add(rolNuevo, motivoAudit);
    for (const r of quitar) await agente.roles.remove(r, motivoAudit).catch(() => {});
    if (escAntes?.id !== escDespues?.id) {
      const a = escAntes && rolDe(guild, escAntes.nombre);
      const b = escDespues && rolDe(guild, escDespues.nombre);
      if (a?.editable) await agente.roles.remove(a, motivoAudit).catch(() => {});
      if (b?.editable) await agente.roles.add(b, motivoAudit).catch(() => {});
    }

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
