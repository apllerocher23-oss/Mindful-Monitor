export interface IStorage {
  // No persistence needed for this demo, but keeping interface for consistency
}

export class MemStorage implements IStorage {
  constructor() {
    // In-memory storage initialization if needed
  }
}

export const storage = new MemStorage();
