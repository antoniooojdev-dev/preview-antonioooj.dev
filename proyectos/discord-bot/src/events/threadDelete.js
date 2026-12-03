import { Events } from "discord.js";
import { db, save } from "../lib/store.js";

// Si se borra el post de una tarea del roadmap, la tarea sale de la lista de /tarea estado
export default {
  name: Events.ThreadDelete,

  /** @param {import("discord.js").AnyThreadChannel} thread */
  async execute(thread) {
    if (!db.tareas?.[thread.id]) return;
    delete db.tareas[thread.id];
    save();
  },
};
