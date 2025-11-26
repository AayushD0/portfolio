import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      console.log("📧 Contact form submission received:");
      console.log("Name:", validatedData.name);
      console.log("Email:", validatedData.email);
      console.log("Message:", validatedData.message);
      console.log("Timestamp:", new Date().toISOString());
      console.log("---");

      res.json({
        success: true,
        message: "Message received successfully. Thank you for reaching out!",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      }
      
      console.error("Error processing contact form:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while processing your message. Please try again.",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
