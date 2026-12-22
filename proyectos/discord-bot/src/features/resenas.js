// Reseñas de clientes: un botón (también por privado) abre un formulario y la respuesta llega a un
// canal que solo ve el equipo. Una por persona y producto: si la repite, se actualiza la suya.
// customId: resena:abrir:<producto> (botón) · resena:enviar:<producto> (formulario)

import { CheckboxGroupBuilder, escapeMarkdown, LabelBuilder, ModalBuilder, RadioGroupBuilder, TextInputBuilder, TextInputStyle } from "discord.js";
import { box, etiqueta, h3, v2 } from "../lib/ui.js";
import { log } from "../lib/logger.js";
import { db, save } from "../lib/store.js";

const CANAL = "1579556664808575088"; // «priv»
const DORADO = 0xd4af37;
const PRODUCTOS = { "police-gold": "Sistema de Policía SAPD GOLD" };

const NOTAS = {
  5: ["Excelente", "Supera lo esperado"],
  4: ["Muy bueno", "Cumple muy bien, con algún detalle por pulir"],
  3: ["Bueno", "Cumple con lo esperado"],
  2: ["Mejorable", "Hay varios aspectos que mejorar"],
  1: ["Malo", "No cumple con lo esperado"],
};
const estrellas = (n) => "⭐".repeat(n);
const CATEGORIAS = {
  general: "Opinión general",
  diseno: "Diseño de la tablet y los menús",
  funciones: "Funciones",
  rendimiento: "Rendimiento",
  instalacion: "Instalación y configuración",
  soporte: "Soporte y atención",
};

export const formulario = (producto) =>
  new ModalBuilder()
    .setCustomId(`resena:enviar:${producto}`)
    .setTitle("Reseña del Police Gold")
    .addLabelComponents(
      new LabelBuilder().setLabel("Valoración").setRadioGroupComponent(
        new RadioGroupBuilder().setCustomId("nota").setRequired(true)
          .addOptions([5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${estrellas(n)}  ${NOTAS[n][0]}`, description: NOTAS[n][1] }))),
      ),
      new LabelBuilder().setLabel("Categorías").setDescription("Se pueden marcar varias").setCheckboxGroupComponent(
        new CheckboxGroupBuilder().setCustomId("categorias").setRequired(true).setMinValues(1).setMaxValues(Object.keys(CATEGORIAS).length)
          .addOptions(Object.entries(CATEGORIAS).map(([value, label]) => ({ value, label }))),
      ),
      new LabelBuilder().setLabel("Reseña").setTextInputComponent(
        new TextInputBuilder().setCustomId("texto").setStyle(TextInputStyle.Paragraph).setMinLength(10).setMaxLength(1000).setRequired(true)
          .setPlaceholder("Experiencia con el script en el servidor"),
      ),
    );

export const ficha = (r, usuario, producto) =>
  v2(
    box(
      [
        etiqueta("Reseña de cliente", PRODUCTOS[producto]),
        `# ${estrellas(r.nota)}\n### ${r.nota}/5  ·  ${NOTAS[r.nota][0]}`,
        "---",
        [h3("Categorías"), r.categorias.map((c) => `\`${CATEGORIAS[c]}\``).join("  ")].join("\n"),
        "---",
        [h3("Reseña"), ...escapeMarkdown(r.texto).split("\n").map((l) => `> ${l}`)].join("\n"),
        "---",
        [`**Cliente:** <@${usuario.id}> (${escapeMarkdown(usuario.username)})`, `-# <t:${Math.floor(r.at / 1000)}:f>`].join("\n"),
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
  const r = {
    nota: Number(interaction.fields.getRadioGroup("nota", true)),
    categorias: [...interaction.fields.getCheckboxGroup("categorias")],
    texto: interaction.fields.getTextInputValue("texto").trim(),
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
