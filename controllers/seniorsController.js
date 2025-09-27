// controllers/seniorsController.js
import {
  getByName,
  ensureSenior,
  addHospitalRecordModel,
  addMedicationRecordModel,
} from "../models/seniors.js";

/**
 * [GET] /api/seniors/:name
 * - 응답 형식: { 이름: { 병원기록: [...], 복용기록: [...] } }
 * - 존재하지 않으면 빈 구조를 반환
 */
export async function getSeniorByName(req, res) {
  const name = req.params.name?.trim();
  if (!name) {
    return res.status(400).json({ message: "name 파라미터가 필요합니다." });
  }

  const data = await getByName(name);
  if (!data) {
    return res.json({ [name]: { 병원기록: [], 복용기록: [] } });
  }
  return res.json({ [name]: data });
}

/**
 * [GET] /api/seniors/:name/hospitalRecords
 * - 병원기록만 배열로 반환 (없으면 빈 배열)
 */
export async function getHospitalRecords(req, res) {
  const name = req.params.name?.trim();
  if (!name) {
    return res.status(400).json({ message: "name 파라미터가 필요합니다." });
  }

  const data = await getByName(name);
  return res.json(data ? data.병원기록 ?? [] : []);
}

/**
 * [GET] /api/seniors/:name/medicationRecords
 * - 복용기록만 배열로 반환 (없으면 빈 배열)
 */
export async function getMedicationRecords(req, res) {
  const name = req.params.name?.trim();
  if (!name) {
    return res.status(400).json({ message: "name 파라미터가 필요합니다." });
  }

  const data = await getByName(name);
  return res.json(data ? data.복용기록 ?? [] : []);
}

/**
 * [POST] /api/seniors/:name/hospitalRecords
 * - 요청 JSON: { 증상, 병원이름, timestamp? }
 */
export async function addHospitalRecord(req, res) {
  const name = req.params.name?.trim();
  if (!name) {
    return res.status(400).json({ message: "name 파라미터가 필요합니다." });
  }

  const { 증상, 병원이름, timestamp } = req.body || {};
  if (!증상 || !병원이름) {
    return res
      .status(400)
      .json({ message: "필수 필드 누락: '증상', '병원이름'이 필요합니다." });
  }

  await ensureSenior(name);

  const record = {
    증상,
    병원이름,
    timestamp: timestamp || new Date().toISOString(),
  };

  const updated = await addHospitalRecordModel(name, record);
  return res.status(201).json({
    message: "병원기록 등록 완료",
    [name]: updated,
  });
}

/**
 * [POST] /api/seniors/:name/medicationRecords
 * - 요청 JSON: { 약품명, 용량?, timestamp? }
 */
export async function addMedicationRecord(req, res) {
  const name = req.params.name?.trim();
  if (!name) {
    return res.status(400).json({ message: "name 파라미터가 필요합니다." });
  }

  const { 약품명, 용량, timestamp } = req.body || {};
  if (!약품명) {
    return res
      .status(400)
      .json({ message: "필수 필드 누락: '약품명'이 필요합니다." });
  }

  await ensureSenior(name);

  const record = {
    약품명,
    용량: 용량 ?? null,
    timestamp: timestamp || new Date().toISOString(),
  };

  const updated = await addMedicationRecordModel(name, record);
  return res.status(201).json({
    message: "복용기록 등록 완료",
    [name]: updated,
  });
}
