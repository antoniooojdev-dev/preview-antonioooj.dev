// /resolución-caso · resolución de un ticket. Se elige el tipo de caso (IAA, denuncia de un suceso u
// otro ticket) y salen dos botones: ✅ Resuelta o ❌ Rechazada (sin motivo). Usa la resolución de los
// tickets (features/tickets.js): «Confirmar lectura», aviso al cerrar y transcripción.
// Tipos de ticket de cada caso: servidores.js → sapd.casos. Permisos: IAA = permisos.casoIaa;
// el resto = permisos.caso o el equipo / encargados del ticket.

import { ButtonStyle, MessageFlags, SlashCommandBuilder } from "discord.js";
import { cfg, E, falla, puede, registrarBoton } from "../features/sapd.js";
import { resolucion } from "../features/tickets.js";
import { db } from "../lib/store.js";
import { btn, row } from "../lib/ui.js";

const CASOS = {
  iaa: "Asuntos internos (IAA)",
  denuncia: "Denuncia de un suceso",
  otro: "Otro ticket",
};

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

/** Caso al que pertenece el ticket (por su tipo) */
function casoDe(guildId, ticket) {
  const casos = cfg(guildId)?.casos ?? {};
  return Object.keys(casos).find((k) => casos[k].includes(ticket.type)) ?? "otro";
}

/** Comprueba ticket, caso y permiso; devuelve el ticket o null (ya respondido) */
async function comprobar(interaction, caso) {
  const ticket = db.tickets[interaction.channelId];
  if (!ticket) return no(interaction, "Este comando solo funciona **dentro de un ticket**."), null;
  const real = casoDe(interaction.guildId, ticket);
  if (real !== caso) return no(interaction, `Este ticket es de **${CASOS[real]}**, no de ${CASOS[caso]}.`), null;
  return ticket;
}

// botones sapd:caso:<caso>:<resuelta|rechazada>
registrarBoton("caso", async (interaction, caso, estado) => {
  if (!(await comprobar(interaction, caso))) return;
  const permitido = puede(interaction.member, caso === "iaa" ? "casoIaa" : "caso");
  if (caso === "iaa" && !permitido) return no(interaction, "Solo Asuntos internos o los mandos resuelven un caso de IAA.");
  // sin permiso SAPD, resolucion() deja pasar solo al equipo o a los encargados del ticket
  return resolucion(interaction, estado === "rechazada" ? "rechazada" : "resuelta", "", { permitido });
});

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("resolución-caso")
    .setDescription("Resolver este ticket: resuelto o rechazado")
    .addStringOption((o) =>
      o
        .setName("caso")
        .setDescription("Tipo de caso")
        .setRequired(true)
        .addChoices(...Object.entries(CASOS).map(([value, name]) => ({ name, value }))),
    ),

  async execute(interaction) {
    const caso = interaction.options.getString("caso", true);
    if (!(await comprobar(interaction, caso))) return;
    if (caso === "iaa" && !puede(interaction.member, "casoIaa")) return no(interaction, "Solo Asuntos internos o los mandos resuelven un caso de IAA.");
    return interaction.reply({
      content: `**${CASOS[caso]}** · ¿Cómo se resuelve?`,
      components: [
        row(
          btn(`sapd:caso:${caso}:resuelta`, "Resuelta", { emoji: E(interaction.guildId, "aceptado", "✅"), style: ButtonStyle.Success }),
          btn(`sapd:caso:${caso}:rechazada`, "Rechazada", { emoji: E(interaction.guildId, "fallido", "❌"), style: ButtonStyle.Danger }),
        ),
      ],
      flags: MessageFlags.Ephemeral,
    });
  },
};
