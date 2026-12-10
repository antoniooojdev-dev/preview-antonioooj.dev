// /bot/privacidad y /bot/terminos: las traducciones salen de src/data/bot-legal.ts (cada texto lleva
// allí sus cuatro idiomas). Aquí solo se convierten al formato del diccionario: español → { en, pt, fr }.
import type { Trad } from "../dict";
import { comunes, privacidad, terminos } from "@/data/bot-legal";

const esTexto = (v: unknown): v is { es: string; en: string; pt: string; fr: string } =>
  !!v && typeof v === "object" && typeof (v as any).es === "string" && typeof (v as any).en === "string";

function recoger(v: unknown, out: Record<string, Trad>) {
  if (esTexto(v)) {
    out[v.es] = { en: v.en, pt: v.pt, fr: v.fr };
    return;
  }
  if (Array.isArray(v)) v.forEach((x) => recoger(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => recoger(x, out));
}

export const bot: Record<string, Trad> = {};
recoger([comunes, privacidad, terminos], bot);
