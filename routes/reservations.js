// routes/reservations.js
import { Router } from "express";
import {
  listAllReservations,
  getReservations,
  createReservation,
} from "../controllers/reservationsController.js";

const router = Router();

/**
 * @openapi
 * /api/reservations:
 *   get:
 *     tags: [Reservations]
 *     summary: 전체 병원 예약 맵 조회 (선택)
 *     description: { 병원이름: [ {환자이름,환자연락처,증상,시간}, ... ], ... }
 *     responses:
 *       200:
 *         description: 병원-예약 맵
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ReservationMap'
 */
router.get("/", listAllReservations);

/**
 * @openapi
 * /api/reservations/{hospitalName}:
 *   get:
 *     tags: [Reservations]
 *     summary: 병원이름으로 예약 목록 조회
 *     parameters:
 *       - name: hospitalName
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: 예약 목록 (배열)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ReservationItem'
 *   post:
 *     tags: [Reservations]
 *     summary: 병원이름으로 예약 등록
 *     parameters:
 *       - name: hospitalName
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservationItem'
 *           example:
 *             환자이름: 양희승
 *             환자연락처: "010-1234-5678"
 *             증상: 복통
 *             시간: "2025-09-28T09:00:00.000Z"
 *     responses:
 *       201:
 *         description: 등록 성공 메시지와 해당 병원 예약목록 반환
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ReservationUpsertResponse'
 *       400:
 *         description: 필수 필드 누락
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorMessage'
 */
router.get("/:hospitalName", getReservations);
router.post("/:hospitalName", createReservation);

export default router;
