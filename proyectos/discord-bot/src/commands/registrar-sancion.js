// /registrar-sanción · deja constancia de una sanción interna a un agente. Tarjeta en el canal de
// sanciones (con cuántas lleva) y copia por privado.

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, hecho, publicar, siguiente, sinPermiso, tarjeta } from "../features/sapd.js";
import { save } from "../lib/store.js";

const TIPOS = {
  verbal: "Amonestación verbal",
  escrita: "Amonestación escrita",
  suspension: "Suspensión de empleo",
  degradacion: "Degradación",
  expulsion: "Expulsión del cuerpo",
};

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("registrar-sanción")
    .setDescription("Registrar una sanción a un agente")
    .addUserOption((o) => o.setName("agente").setDescription("Agente sancionado").setRequired(true))
    .addStringOption((o) =>
      o
        .setName("tipo")
        .setDescription("Tipo de sanción")
        .setRequired(true)
        .addChoices(...Object.entries(TIPOS).map(([value, name]) => ({ name, value }))),
    )
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la sanción").setRequired(true).setMaxLength(1000))
    .addStringOption((o) => o.setName("duracion").setDescription("Duración, si tiene (ej.: 3 días)").setMaxLength(100)),

  async execute(interaction) {
    if (await sinPermiso(interaction, "sancion")) return;
    const agente = interaction.options.getUser("agente", true);
    const tipo = interaction.options.getString("tipo", true);
    const motivo = interaction.options.getString("motivo", true);
    const duracion = interaction.options.getString("duracion");
    const d = datos(interaction.guildId);
    const previas = d.sanciones.filter((s) => s.agente === agente.id).length;
    const numero = siguiente(interaction.guildId, "sancion");

    const payload = tarjeta({
      guild: interaction.guild,
      tipo: "Sanción",
      numero,
      titulo: TIPOS[tipo],
      subtitulo: previas ? `Es su sanción número ${previas + 1}` : "Primera sanción de este agente",
      campos: [["Agente", `<@${agente.id}>`], ["Tipo", TIPOS[tipo]], duracion && ["Duración", duracion], ["Motivo", motivo]],
      por: interaction.user.id,
      color: colorDe(interaction.guildId, "sancion"),
    });
    const msg = await publicar(interaction, "sanciones", payload, { usuarios: [agente.id], dm: agente });
    d.sanciones.push({ numero, agente: agente.id, tipo, motivo, duracion, por: interaction.user.id, at: Date.now(), msg: msg.url });
    save();
    return hecho(interaction, `Sanción **#${String(numero).padStart(4, "0")}** registrada a <@${agente.id}>.`, msg);
  },
};
