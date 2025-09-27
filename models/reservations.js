// models/reservations.js
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "reservations.json");
const TMP_FILE = DATA_FILE + ".tmp";

let cache = null;

// 병원이름 키 정규화: 유니코드 정규화 + 앞뒤 공백 제거 + 연속 공백 1칸
function normKey(s) {
  return String(s ?? "").normalize("NFC").trim().replace(/\s+/g, " ");
}

async function atomicWrite(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(TMP_FILE, data, "utf-8");
  await fs.rename(TMP_FILE, file);
}

async function load() {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    cache = JSON.parse(raw);
  } catch (e) {
    // 파일 없거나 JSON 깨졌으면 새로 만든다
    cache = {};
    await atomicWrite(DATA_FILE, JSON.stringify(cache, null, 2) + "\n");
  }
  // 런타임에서 실제 쓰는 경로를 한 번 찍어 확인
  console.log("[reservations] DATA_FILE =", DATA_FILE);
  return cache;
}

async function save() {
  try {
    await atomicWrite(DATA_FILE, JSON.stringify(cache, null, 2) + "\n");
    // 저장 성공 로그
    // console.log("[reservations] saved. size(keys) =", Object.keys(cache || {}).length);
  } catch (e) {
    console.error("[reservations] save() failed:", e);
    throw e;
  }
}

export async function getAllReservations() {
  const db = await load();
  return db;
}

export async function getReservationsByHospital(hospitalNameRaw) {
  const db = await load();
  const key = normKey(hospitalNameRaw);
  const list = db[key] || [];
  // console.log("[GET] hospitalName(raw|norm):", hospitalNameRaw, "|", key, "->", list.length);
  return list;
}

export async function addReservation(hospitalNameRaw, reservation) {
  const db = await load();
  const key = normKey(hospitalNameRaw);
  if (!db[key]) db[key] = [];
  db[key].push(reservation);
  await save();
  // console.log("[POST] hospitalName(raw|norm):", hospitalNameRaw, "|", key, "->", db[key].length);
  return db[key];
}
