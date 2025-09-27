// controllers/reservationsController.js
import {
  getAllReservations,
  getReservationsByHospital,
  addReservation,
} from "../models/reservations.js";

/**
 * [GET] /api/reservations
 * - 전체 맵 반환 (선택 기능) -> { 병원이름: [ {...}, ... ], ... }
 */
export async function listAllReservations(req, res) {
  const all = await getAllReservations();
  return res.json(all);
}

/**
 * [GET] /api/reservations/:hospitalName
 * - 병원이름으로 예약 리스트 조회
 */
export async function getReservations(req, res) {
  const hospitalName = req.params.hospitalName?.trim();
  if (!hospitalName) {
    return res.status(400).json({ message: "hospitalName 파라미터가 필요합니다." });
  }
  const list = await getReservationsByHospital(hospitalName);
  return res.json(list); // 배열
}

/**
 * [POST] /api/reservations/:hospitalName
 * - 요청 JSON: { 환자이름, 환자연락처, 증상, 시간? }
 * - 시간 생략 시 서버가 ISO8601 현재시간으로 자동 생성
 * - 응답: { message, 병원이름, 예약목록 }
 */
export async function createReservation(req, res) {
  const hospitalName = req.params.hospitalName?.trim();
  if (!hospitalName) {
    return res.status(400).json({ message: "hospitalName 파라미터가 필요합니다." });
  }

  const { 환자이름, 환자연락처, 증상, 시간 } = req.body || {};
  if (!환자이름 || !환자연락처 || !증상) {
    return res.status(400).json({ message: "필드 누락: '환자이름', '환자연락처', '증상'은 필수입니다." });
  }

  const reservation = {
    환자이름,
    환자연락처,
    증상,
    시간: 시간 || new Date().toISOString(),
  };

  const updatedList = await addReservation(hospitalName, reservation);

  return res.status(201).json({
    message: "예약 등록 완료",
    병원이름: hospitalName,
    예약목록: updatedList,
  });
}
