import { Events, MessageFlags } from "discord.js";
import * as tickets from "../features/tickets.js";
import * as verification from "../features/verification.js";
import * as polls from "../features/polls.js";
import * as giveaways from "../features/giveaways.js";
import * as selfroles from "../features/selfroles.js";
import * as announcements from "../features/announcements.js";
import * as projects from "../features/projects.js";
import * as idioma from "../features/idioma.js";
import * as tareas from "../features/tareas.js";
import * as clientes from "../features/clientes.js";
import * as enlaces from "../features/enlaces.js";
import * as sapd from "../features/sapd.js";
import * as permisos from "../features/permisos.js";
import * as resenas from "../features/resenas.js";
import { onModal as proyectoModal } from "../commands/proyecto.js";
import { onModal as novedadModal } from "../commands/novedad.js";
import { onModal as publicarModal } from "../commands/publicar.js";
import { fail } from "../lib/embeds.js";
import { log } from "../lib/logger.js";
import { extra, tieneComando, tieneModulo } from "../servidores.js";

// En un servidor extra (src/servidores.js) cada función necesita su módulo activado
const MODULO = { verify: "verificacion", ticket: "tickets", sapd: "sapd" };
// botones de funciones que van con un comando: funcionan si ese servidor tiene el comando
const DE_COMANDO = { poll: "encuesta", giveaway: "sorteo", permisos: "permisos", enlace: "creditos" };

// customId de botones, menús y formularios: "<función>:<acción>:<argumento>"
const handlers = {
  button: {
    ticket: tickets.onButton,
    verify: verification.onButton,
    poll: polls.onButton,
    giveaway: giveaways.onButton,
    roles: selfroles.onButton,
    proyecto: projects.onButton,
    tarea: tareas.onButton,
    bot: clientes.onButton,
    sapd: sapd.onButton,
    permisos: permisos.onButton,
    resena: resenas.onButton,
  },
  select: {
    ticket: tickets.onSelect,
    roles: selfroles.onSelect,
    idioma: idioma.onSelect,
    bot: clientes.onSelect,
    enlace: enlaces.onSelect,
    permisos: permisos.onSelect,
  },
  modal: {
    ticket: tickets.onModal,
    anuncio: announcements.onModal,
    proyecto: proyectoModal,
    novedad: novedadModal,
    publicar: publicarModal,
    tarea: tareas.onModal,
    bot: clientes.onModal,
    sapd: sapd.onModal,
    resena: resenas.onModal,
  },
};

async function replyError(interaction, text = "Ha ocurrido un error. Inténtalo de nuevo.") {
  const payload = { embeds: [fail(text)], flags: MessageFlags.Ephemeral };
  if (interaction.replied || interaction.deferred) await interaction.followUp(payload).catch(() => {});
  else await interaction.reply(payload).catch(() => {});
}

export default {
  name: Events.InteractionCreate,

  /** @param {import("discord.js").Interaction} interaction */
  async execute(interaction) {
    if (!interaction.inCachedGuild()) {
      // «Confirmar lectura» de los avisos SAPD: llega por privado
      if (interaction.isButton() && interaction.customId.startsWith("sapd:leido:")) {
        const [, , guildId, clave] = interaction.customId.split(":");
        return sapd.onButton(interaction, "leido", guildId, clave).catch((err) => log.error("sapd:leido:", err));
      }
      // botones de las citaciones SAPD (también llegan por privado): sapd:cita:<accion>:<guildId>:<id>
      if (interaction.isButton() && interaction.customId.startsWith("sapd:cita:")) {
        const [, , accion, guildId, id] = interaction.customId.split(":");
        return sapd.onButton(interaction, "cita", accion, guildId, id).catch((err) => log.error("sapd:cita:", err));
      }
      // reseñas de clientes: el botón y su formulario (llegan por privado)
      if ((interaction.isButton() || interaction.isModalSubmit()) && interaction.customId.startsWith("resena:")) {
        const [, accion, producto] = interaction.customId.split(":");
        const fn = interaction.isButton() ? resenas.onButton : resenas.onModal;
        return fn(interaction, accion, producto).catch(async (err) => {
          log.error(`${interaction.customId}:`, err);
          await replyError(interaction);
        });
      }
      if (interaction.isRepliable()) await replyError(interaction, "Este bot solo funciona dentro de un servidor.");
      return;
    }

    const esExtra = !!extra(interaction.guildId);
    // servidor de un cliente en pausa (/bot): no se atiende nada
    if (esExtra && clientes.suspendido(interaction.guildId)) {
      if (interaction.isRepliable()) await interaction.reply(clientes.avisoPausa()).catch(() => {});
      return;
    }
    // comandos: en un servidor extra solo los de su lista; los «soloExtra» no funcionan en el de AJ
    if (interaction.isAutocomplete() || interaction.isChatInputCommand()) {
      const cmd = interaction.client.commands.get(interaction.commandName);
      if (esExtra ? !tieneComando(interaction.guildId, interaction.commandName) : cmd?.soloExtra) return;
    }

    if (interaction.isAutocomplete()) {
      const command = interaction.client.commands.get(interaction.commandName);
      await command?.autocomplete?.(interaction).catch((err) => log.warn(`Autocompletar /${interaction.commandName}:`, err.message));
      return;
    }

    if (interaction.isChatInputCommand()) {
      const command = interaction.client.commands.get(interaction.commandName);
      // comandos que no son de este bot (los atiende el bot de la web, que usa la misma app)
      if (!command) return;
      // /permisos: si ese comando tiene roles fijados, solo ellos (o Administrador) y mandan sobre sus reglas
      const porRoles = permisos.comprobar(interaction.member, interaction.commandName);
      if (porRoles === false) {
        return interaction.reply({
          embeds: [fail("No tienes ninguno de los roles que pueden usar este comando.")],
          flags: MessageFlags.Ephemeral,
        });
      }
      interaction.permitidoPorRoles = porRoles === true;
      try {
        await command.execute(interaction);
      } catch (err) {
        log.error(`/${interaction.commandName}:`, err);
        await replyError(interaction);
      }
      return;
    }

    const kind = interaction.isButton() ? "button" : interaction.isStringSelectMenu() || interaction.isRoleSelectMenu() ? "select" : interaction.isModalSubmit() ? "modal" : null;
    if (!kind) return;

    const [feature, action, ...args] = interaction.customId.split(":");
    if (esExtra) {
      const permitido = MODULO[feature]
        ? tieneModulo(interaction.guildId, MODULO[feature])
        : DE_COMANDO[feature]
          ? tieneComando(interaction.guildId, DE_COMANDO[feature])
          : false;
      if (!permitido) return;
    }
    const handler = handlers[kind][feature];
    if (!handler) return;
    try {
      await handler(interaction, action, ...args);
    } catch (err) {
      log.error(`${kind} ${interaction.customId}:`, err);
      await replyError(interaction);
    }
  },
};
