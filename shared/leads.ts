import { z } from "zod";

export const validDdds = new Set([
  "11","12","13","14","15","16","17","18","19","21","22","24","27","28",
  "31","32","33","34","35","37","38","41","42","43","44","45","46","47",
  "48","49","51","53","54","55","61","62","63","64","65","66","67","68",
  "69","71","73","74","75","77","79","81","82","83","84","85","86","87",
  "88","89","91","92","93","94","95","96","97","98","99",
]);

export const leadInterests = [
  "Locação por hora",
  "Locação por período",
  "Consultório + Laboratório Digital",
  "Conhecer o espaço e programa de vantagens",
] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo.").max(150)
    .refine((name) => name.split(/\s+/).length >= 2, "Informe nome e sobrenome."),
  phone: z.string().max(30).transform((phone) => phone.replace(/\D/g, ""))
    .refine((phone) => /^\d{2}9\d{8}$/.test(phone) && validDdds.has(phone.slice(0, 2)), "Informe um WhatsApp válido com DDD e 9 dígitos."),
  specialty: z.string().trim().max(150).optional().default(""),
  interest: z.enum(leadInterests, { errorMap: () => ({ message: "Selecione seu interesse principal." }) }),
});

export type LeadInput = z.infer<typeof leadSchema>;
