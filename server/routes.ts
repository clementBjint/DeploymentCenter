import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertClientSchema, insertSiteSchema, insertPackageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Client routes
  app.get("/api/clients", async (req, res) => {
    try {
      const clients = await storage.getClients();
      res.json(clients);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch clients" });
    }
  });

  app.get("/api/clients/:id", async (req, res) => {
    try {
      const client = await storage.getClient(req.params.id);
      if (!client) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.json(client);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch client" });
    }
  });

  app.post("/api/clients", async (req, res) => {
    try {
      const validatedData = insertClientSchema.parse(req.body);
      const client = await storage.createClient(validatedData);
      res.status(201).json(client);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid client data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create client" });
    }
  });

  app.put("/api/clients/:id", async (req, res) => {
    try {
      const updates = req.body;
      const client = await storage.updateClient(req.params.id, updates);
      if (!client) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.json(client);
    } catch (error) {
      res.status(500).json({ error: "Failed to update client" });
    }
  });

  app.delete("/api/clients/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteClient(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete client" });
    }
  });

  // Site routes
  app.post("/api/clients/:clientId/sites", async (req, res) => {
    try {
      const siteData = { ...req.body, clientId: req.params.clientId };
      const validatedData = insertSiteSchema.parse(siteData);
      const site = await storage.createSite(validatedData);
      res.status(201).json(site);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid site data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create site" });
    }
  });

  app.put("/api/sites/:id", async (req, res) => {
    try {
      const updates = req.body;
      const site = await storage.updateSite(req.params.id, updates);
      if (!site) {
        return res.status(404).json({ error: "Site not found" });
      }
      res.json(site);
    } catch (error) {
      res.status(500).json({ error: "Failed to update site" });
    }
  });

  app.delete("/api/sites/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSite(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Site not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete site" });
    }
  });

  // Package routes
  app.post("/api/sites/:siteId/packages", async (req, res) => {
    try {
      const packageData = { ...req.body, siteId: req.params.siteId };
      const validatedData = insertPackageSchema.parse(packageData);
      const pkg = await storage.createPackage(validatedData);
      res.status(201).json(pkg);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid package data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create package" });
    }
  });

  app.put("/api/packages/:id", async (req, res) => {
    try {
      const updates = req.body;
      const pkg = await storage.updatePackage(req.params.id, updates);
      if (!pkg) {
        return res.status(404).json({ error: "Package not found" });
      }
      res.json(pkg);
    } catch (error) {
      res.status(500).json({ error: "Failed to update package" });
    }
  });

  app.delete("/api/packages/:id", async (req, res) => {
    try {
      const deleted = await storage.deletePackage(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Package not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete package" });
    }
  });

  // Package actions
  app.post("/api/packages/:id/retry", async (req, res) => {
    try {
      const pkg = await storage.updatePackage(req.params.id, { 
        status: 'in-progress',
        error: null 
      });
      if (!pkg) {
        return res.status(404).json({ error: "Package not found" });
      }
      
      // Simulate retry logic - in real app this would trigger deployment
      setTimeout(async () => {
        await storage.updatePackage(req.params.id, { 
          status: 'success',
          lastDeployed: new Date()
        });
      }, 2000);
      
      res.json(pkg);
    } catch (error) {
      res.status(500).json({ error: "Failed to retry package deployment" });
    }
  });

  app.post("/api/packages/:id/update", async (req, res) => {
    try {
      const pkg = await storage.updatePackage(req.params.id, { 
        status: 'in-progress'
      });
      if (!pkg) {
        return res.status(404).json({ error: "Package not found" });
      }
      
      // Simulate update logic - in real app this would trigger deployment
      setTimeout(async () => {
        const currentPkg = await storage.updatePackage(req.params.id, { 
          status: 'success',
          installedVersion: pkg.latestVersion,
          lastDeployed: new Date()
        });
      }, 3000);
      
      res.json(pkg);
    } catch (error) {
      res.status(500).json({ error: "Failed to update package" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
