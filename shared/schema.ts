import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const clients = pgTable("clients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  tenantId: text("tenant_id").notNull().unique(),
  licensedProducts: jsonb("licensed_products").$type<string[]>().notNull().default([]),
  contacts: jsonb("contacts").$type<Contact[]>().notNull().default([]),
  config: jsonb("config").$type<ClientConfig>().notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const sites = pgTable("sites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull().references(() => clients.id),
  name: text("name").notNull(),
  url: text("url").notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const packages = pgTable("packages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  siteId: varchar("site_id").notNull().references(() => sites.id),
  name: text("name").notNull(),
  title: text("title").notNull(),
  installedVersion: text("installed_version").notNull(),
  latestVersion: text("latest_version").notNull(),
  status: text("status").notNull(),
  lastDeployed: timestamp("last_deployed").notNull(),
  error: jsonb("error").$type<PackageError>(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

// Types
export interface Contact {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface ClientConfig {
  tenantName: string;
  isActive: boolean;
}

export interface PackageError {
  code: string;
  message: string;
  resolution: string;
}

// Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertClientSchema = createInsertSchema(clients).omit({
  id: true,
  createdAt: true,
});

export const insertSiteSchema = createInsertSchema(sites).omit({
  id: true,
  createdAt: true,
});

export const insertPackageSchema = createInsertSchema(packages).omit({
  id: true,
  createdAt: true,
});

// Inferred types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Client = typeof clients.$inferSelect;
export type InsertClient = z.infer<typeof insertClientSchema>;

export type Site = typeof sites.$inferSelect;
export type InsertSite = z.infer<typeof insertSiteSchema>;

export type Package = typeof packages.$inferSelect;
export type InsertPackage = z.infer<typeof insertPackageSchema>;

// Extended types for dashboard
export interface ClientWithSites extends Client {
  sites: SiteWithPackages[];
}

export interface SiteWithPackages extends Site {
  packages: Package[];
}
