// main.ts — entrypoint make.fun: "The agent builds a game from one prompt"
// Node 22, stdlib only, tanpa network.
// Membaca POST.json di samping file ini, memvalidasi URL post X di dalamnya,
// lalu menyalin POST.json byte-for-byte ke $MAKEFUN_OUTPUT_DIR.
// Semua path diturunkan dari import.meta.url (bukan CWD) supaya grader yang
// jalan dari cwd / tetap menemukan file yang benar.

import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_POST_BYTES = 16_384;
const POST_FILE = "POST.json";
const STATUS_URL_PATTERN =
  /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function repoDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR belum diset");
  }
  return dir;
}

async function readPostJson(): Promise<Buffer> {
  const path = join(repoDir(), POST_FILE);
  const info = await stat(path);
  if (info.size > MAX_POST_BYTES) {
    throw new Error(
      `POST.json terlalu besar: ${info.size} byte (maks ${MAX_POST_BYTES})`,
    );
  }
  return readFile(path);
}

function parsePostUrl(raw: Buffer): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    throw new Error("POST.json bukan JSON yang valid");
  }
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("url" in parsed) ||
    typeof (parsed as { url: unknown }).url !== "string"
  ) {
    throw new Error('POST.json harus berisi {"url": "<string>"}');
  }
  const url = (parsed as { url: string }).url;
  if (!STATUS_URL_PATTERN.test(url)) {
    throw new Error(
      `URL post tidak valid: ${url} (harus https://x.com/<handle>/status/<angka>)`,
    );
  }
  return url;
}

async function copyPostToOutput(raw: Buffer): Promise<string> {
  const dir = outputDir();
  await mkdir(dir, { recursive: true });
  const dest = join(dir, POST_FILE);
  // Tulis buffer yang sudah divalidasi, bukan baca ulang dari repo:
  // isi output dijamin identik byte-for-byte dengan POST.json yang lolos gate.
  await writeFile(dest, raw);
  return dest;
}

async function main(): Promise<void> {
  const raw = await readPostJson();
  const url = parsePostUrl(raw);
  const dest = await copyPostToOutput(raw);
  console.log(`OK: ${url} -> ${dest}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
