import { type User, type InsertUser, type Client, type InsertClient, type Site, type InsertSite, type Package, type InsertPackage, type ClientWithSites } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Client operations
  getClients(): Promise<ClientWithSites[]>;
  getClient(id: string): Promise<ClientWithSites | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, updates: Partial<Client>): Promise<Client | undefined>;
  deleteClient(id: string): Promise<boolean>;
  
  // Site operations
  getSitesByClient(clientId: string): Promise<Site[]>;
  createSite(site: InsertSite): Promise<Site>;
  updateSite(id: string, updates: Partial<Site>): Promise<Site | undefined>;
  deleteSite(id: string): Promise<boolean>;
  
  // Package operations
  getPackagesBySite(siteId: string): Promise<Package[]>;
  createPackage(pkg: InsertPackage): Promise<Package>;
  updatePackage(id: string, updates: Partial<Package>): Promise<Package | undefined>;
  deletePackage(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private clients: Map<string, Client>;
  private sites: Map<string, Site>;
  private packages: Map<string, Package>;

  constructor() {
    this.users = new Map();
    this.clients = new Map();
    this.sites = new Map();
    this.packages = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getClients(): Promise<ClientWithSites[]> {
    const clients = Array.from(this.clients.values());
    const result: ClientWithSites[] = [];
    
    for (const client of clients) {
      const sites = await this.getSitesByClient(client.id);
      const sitesWithPackages = [];
      
      for (const site of sites) {
        const packages = await this.getPackagesBySite(site.id);
        sitesWithPackages.push({ ...site, packages });
      }
      
      result.push({ ...client, sites: sitesWithPackages });
    }
    
    return result;
  }

  async getClient(id: string): Promise<ClientWithSites | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    
    const sites = await this.getSitesByClient(client.id);
    const sitesWithPackages = [];
    
    for (const site of sites) {
      const packages = await this.getPackagesBySite(site.id);
      sitesWithPackages.push({ ...site, packages });
    }
    
    return { ...client, sites: sitesWithPackages };
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const id = randomUUID();
    const client: Client = { 
      ...insertClient, 
      id,
      createdAt: new Date()
    };
    this.clients.set(id, client);
    return client;
  }

  async updateClient(id: string, updates: Partial<Client>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    
    const updatedClient = { ...client, ...updates };
    this.clients.set(id, updatedClient);
    return updatedClient;
  }

  async deleteClient(id: string): Promise<boolean> {
    return this.clients.delete(id);
  }

  async getSitesByClient(clientId: string): Promise<Site[]> {
    return Array.from(this.sites.values()).filter(site => site.clientId === clientId);
  }

  async createSite(insertSite: InsertSite): Promise<Site> {
    const id = randomUUID();
    const site: Site = { 
      ...insertSite, 
      id,
      createdAt: new Date()
    };
    this.sites.set(id, site);
    return site;
  }

  async updateSite(id: string, updates: Partial<Site>): Promise<Site | undefined> {
    const site = this.sites.get(id);
    if (!site) return undefined;
    
    const updatedSite = { ...site, ...updates };
    this.sites.set(id, updatedSite);
    return updatedSite;
  }

  async deleteSite(id: string): Promise<boolean> {
    return this.sites.delete(id);
  }

  async getPackagesBySite(siteId: string): Promise<Package[]> {
    return Array.from(this.packages.values()).filter(pkg => pkg.siteId === siteId);
  }

  async createPackage(insertPackage: InsertPackage): Promise<Package> {
    const id = randomUUID();
    const pkg: Package = { 
      ...insertPackage, 
      id,
      createdAt: new Date()
    };
    this.packages.set(id, pkg);
    return pkg;
  }

  async updatePackage(id: string, updates: Partial<Package>): Promise<Package | undefined> {
    const pkg = this.packages.get(id);
    if (!pkg) return undefined;
    
    const updatedPackage = { ...pkg, ...updates };
    this.packages.set(id, updatedPackage);
    return updatedPackage;
  }

  async deletePackage(id: string): Promise<boolean> {
    return this.packages.delete(id);
  }
}

export const storage = new MemStorage();
