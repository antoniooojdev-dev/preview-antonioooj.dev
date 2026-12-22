// Reseñas de clientes: un botón (también por privado) abre un formulario y la respuesta llega a un
// canal que solo ve el equipo. Una por persona y producto: si la repite, se actualiza la suya.
// customId: resena:abrir:<producto> (botón) · resena:enviar:<producto> (formulario)

import { escapeMarkdown, LabelBuilder, ModalBuilder, StringSelectMenuBuilder, TextInputBuilder, TextInputStyle } from "discord.js";
import { box, etiqueta, h1, h3, v2 } from "../lib/ui.js";
import { log } from "../lib/logger.js";
import { db, save } from "../lib/store.js";

const CANAL = "1579556664808575088"; // «priv»
const DORADO = 0xd4af37;
const PRODUCTOS = { "police-gold": "Sistema de Policía SAPD GOLD" };

const NOTAS = { 5: "Excelente", 4: "Muy bueno", 3: "Bueno", 2: "Mejorable", 1: "Malo" };
const estrellas = (n) => "★".repeat(n) + "☆".repeat(5 - n);
const CATEGORIAS = {
  general: "Opinión general",
  diseno: "Diseño de la tablet y los menús",
  funciones: "Funciones",
  rendimiento: "Rendimiento",
  instalacion: "Instalación y configuración",
  soporte: "Soporte y atención",
};
const PUBLICAR = { si: "Sí, con mi nombre", anonimo: "Sí, de forma anónima", no: "No, que sea privada" };

const menu = (id, placeholder, opciones) =>
  new StringSelectMenuBuilder().setCustomId(id).setPlaceholder(placeholder).setRequired(true).addOptions(opciones);
const opciones = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));

export const formulario = (producto) =>
  new ModalBuilder()
    .setCustomId(`resena:enviar:${producto}`)
    .setTitle("Reseña del Police Gold")
    .addLabelComponents(
      new LabelBuilder().setLabel("Valoración").setStringSelectMenuComponent(
        menu("nota", "Elegir una valoración", [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${estrellas(n)}  ${NOTAS[n]}` }))),
      ),
      new LabelBuilder().setLabel("Categoría").setDescription("Aspecto del script sobre el que trata la reseña").setStringSelectMenuComponent(
        menu("categoria", "Elegir una categoría", opciones(CATEGORIAS)),
      ),
      new LabelBuilder().setLabel("Reseña").setTextInputComponent(
        new TextInputBuilder().setCustomId("texto").setStyle(TextInputStyle.Paragraph).setMinLength(10).setMaxLength(1000).setRequired(true)
          .setPlaceholder("Experiencia con el script en el servidor"),
      ),
      new LabelBuilder().setLabel("¿Se puede publicar?").setStringSelectMenuComponent(
        menu("publicar", "Elegir una opción", opciones(PUBLICAR)),
      ),
    );

export const ficha = (r, usuario, producto) =>
  v2(
    box(
      [
        etiqueta("Reseña de cliente", PRODUCTOS[producto]),
        h1(`${estrellas(r.nota)}  ${NOTAS[r.nota]}`),
        "---",
        [h3(CATEGORIAS[r.categoria]), ...escapeMarkdown(r.texto).split("\n").map((l) => `> ${l}`)].join("\n"),
        "---",
        [`**Cliente:** <@${usuario.id}> (${escapeMarkdown(usuario.username)})`, `**Publicar:** ${PUBLICAR[r.publicar]}`, `-# <t:${Math.floor(r.at / 1000)}:f>`].join("\n"),
      ],
      DORADO,
    ),
  );

export async function onButton(interaction, accion, producto) {
  if (accion !== "abrir" || !Object.hasOwn(PRODUCTOS, producto)) return;
  await interaction.showModal(formulario(producto));
}

export async function onModal(interaction, accion, producto) {
  if (accion !== "enviar" || !Object.hasOwn(PRODUCTOS, producto)) return;
  const campo = (id) => interaction.fields.getStringSelectValues(id)[0];
  const r = {
    nota: Number(campo("nota")),
    categoria: campo("categoria"),
    texto: interaction.fields.getTextInputValue("texto").trim(),
    publicar: campo("publicar"),
    at: Date.now(),
  };
  await interaction.deferReply({ flags: 64 });

  db.resenas ??= {};
  const lista = (db.resenas[producto] ??= {});
  const anterior = lista[interaction.user.id];
  lista[interaction.user.id] = { ...r, messageId: anterior?.messageId ?? null };
  save();

  const canal = await interaction.client.channels.fetch(CANAL);
  const cuerpo = { ...ficha(r, interaction.user, producto), allowedMentions: { parse: [] } };
  let m = anterior?.messageId ? await canal.messages.edit(anterior.messageId, cuerpo).catch(() => null) : null;
  m ??= await canal.send(cuerpo);
  lista[interaction.user.id].messageId = m.id;
  save();
  log.info(`Reseña de ${interaction.user.username} (${producto}): ${r.nota}/5`);

  await interaction.editReply({
    ...v2(
      box([h3(anterior ? "Reseña actualizada" : "Reseña enviada"), "Se agradece el tiempo dedicado. Para modificarla, basta con volver a rellenar el formulario."], DORADO),
    ),
  });
}
