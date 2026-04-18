import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const DATA_FILE = path.join(process.cwd(), 'data', 'commitments.json');

export type CommitmentType = 'plant_trees' | 'care' | 'protect' | 'tell' | 'nothing';

export interface Commitment {
  id: string;
  type: CommitmentType;
  tree_count?: number;
  timeline?: string;
  created_at: string;
}

interface DataStore {
  entries: Commitment[];
}

let writeLock = false;
const writeQueue: (() => void)[] = [];

function runNext() {
  if (writeQueue.length === 0) { writeLock = false; return; }
  writeLock = true;
  const next = writeQueue.shift()!;
  next();
}

export function readCommitments(): DataStore {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw) as DataStore;
  } catch {
    return { entries: [] };
  }
}

export function writeCommitment(data: Omit<Commitment, 'id' | 'created_at'>): Promise<Commitment> {
  const entry: Commitment = { id: uuidv4(), created_at: new Date().toISOString(), ...data };
  return new Promise((resolve, reject) => {
    const task = () => {
      try {
        const store = readCommitments();
        store.entries.push(entry);
        fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
        resolve(entry);
      } catch (err) {
        reject(err);
      } finally {
        runNext();
      }
    };
    if (writeLock) { writeQueue.push(task); }
    else { writeLock = true; task(); }
  });
}

export function getStats() {
  const { entries } = readCommitments();
  return {
    trees_promised: entries
      .filter(e => e.type === 'plant_trees')
      .reduce((sum, e) => sum + (e.tree_count || 0), 0),
    care: entries.filter(e => e.type === 'care').length,
    protect: entries.filter(e => e.type === 'protect').length,
    tell: entries.filter(e => e.type === 'tell').length,
    nothing: entries.filter(e => e.type === 'nothing').length,
  };
}
