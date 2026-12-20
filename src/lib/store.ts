import "server-only";
import { promises as fs } from "fs";
import path from "path";

/**
 * Minimal file-backed JSON store, entirely inside this app (no external DB).
 * Suitable for a single-instance Node host with a persistent disk.
 * It is NOT suitable for serverless platforms with a read-only or ephemeral
 * filesystem; swap this module for a database adapter there. All callers go
 * through readAll/mutate, so only this file would change.
 */
const dir = () => process.env.DATA_DIR || path.join(process.cwd(), ".data");

let chain: Promise<unknown> = Promise.resolve();
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(() => fn());
  chain = run.catch(() => undefined);
  return run;
}

export async function readAll<T>(name: string): Promise<T[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(dir(), `${name}.json`), "utf8")) as T[];
  } catch {
    return [];
  }
}

/** Read-modify-write under a process-wide lock, with atomic replace. */
export function mutate<T, R>(name: string, fn: (rows: T[]) => R): Promise<R> {
  return withLock(async () => {
    const rows = await readAll<T>(name);
    const result = fn(rows);
    await fs.mkdir(dir(), { recursive: true });
    const file = path.join(dir(), `${name}.json`);
    const tmp = `${file}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(rows, null, 2));
    await fs.rename(tmp, file);
    return result;
  });
}
