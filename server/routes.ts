import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { leadSchema } from "@shared/leads";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Reuse the existing database without replacing or migrating historical data.
  app.post("/api/leads", async (req, res) => {
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      return res.status(400).json({
        message: issue.message,
        field: issue.path.join("."),
      });
    }
    try {
      const { name, phone, specialty, interest } = parsed.data;
      const lead = await storage.createInquiry({
        name,
        phone,
        service: specialty,
        message: `ELO CoLab · Agendamento de visita\nInteresse: ${interest}`,
      });
      return res.status(201).json({
        id: lead.id,
        message: "Recebemos seu pedido de visita. Nossa equipe entrará em contato para combinar o melhor horário.",
      });
    } catch {
      console.error("Não foi possível salvar o pedido de visita ELO CoLab.");
      return res.status(500).json({
        message: "Não foi possível salvar seu pedido. Tente novamente ou fale diretamente com nossa equipe pelo WhatsApp.",
      });
    }
  });

  // Simple form submission for contact
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
