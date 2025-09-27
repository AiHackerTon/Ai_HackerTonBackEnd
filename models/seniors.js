// models/seniors.js
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// data/seniors.json 경로
const DATA_FILE = path.join(__dirname, "..", "data", "seniors.json");

// 내부 메모리 캐시
let seniorsCache = null;

// 파일 로드
async function load() {
  if (seniorsCache) return seniorsCache;

  try {
    const json = await fs.readFile(DATA_FILE, "utf-8");
    seniorsCache = JSON.parse(json);
  } catch (e) {
    // 파일 없으면 기본 구조 생성
    seniorsCache = {
      "홍길동": {
        "병원기록": [
          { "증상": "어지러움", "병원이름": "서울내과", "timestamp": "2025-09-20T09:00:00.000Z" }
        ],
        "복용기록": [
          { "약품명": "아스피린", "용량": "100mg", "timestamp": "2025-09-21T08:00:00.000Z" }
        ]
      },
      "김영희": { "병원기록": [], "복용기록": [] }
    };

    // 폴더 보장 후 저장
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(seniorsCache, null, 2), "utf-8");
  }

  return seniorsCache;
}

// 파일 저장
async function save() {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(seniorsCache, null, 2), "utf-8");
}

// 공개 API
export async function getByName(name) {
  const db = await load();
  return db[name] || null;
}

export async function ensureSenior(name) {
  const db = await load();
  if (!db[name]) {
    db[name] = { "병원기록": [], "복용기록": [] };
    await save();
  }
}

export async function addHospitalRecordModel(name, record) {
  const db = await load();
  if (!db[name]) db[name] = { "병원기록": [], "복용기록": [] };
  db[name]["병원기록"].push(record);
  await save();
  return db[name];
}

export async function addMedicationRecordModel(name, record) {
  const db = await load();
  if (!db[name]) db[name] = { "병원기록": [], "복용기록": [] };
  db[name]["복용기록"].push(record);
  await save();
  return db[name];
}
