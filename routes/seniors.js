// routes/seniors.js
import { Router } from "express";
import {
  getSeniorByName,
  getHospitalRecords,
  getMedicationRecords,
  addHospitalRecord,
  addMedicationRecord,
} from "../controllers/seniorsController.js";

const router = Router();

/**
 * @openapi
 * /api/seniors/{name}:
 *   get:
 *     tags: [Seniors]
 *     summary: 이름으로 노인 상세 정보 조회 (병원기록+복용기록)
 *     description: 노인분의 병원기록과 복용기록을 함께 조회합니다. 존재하지 않으면 빈 구조 반환.
 *     parameters:
 *       - name: name
 *         in: path
 *         required: true
 *         description: 노인분 성함
 *         schema:
 *           type: string
 *           example: 홍길동
 *     responses:
 *       200:
 *         description: { 이름: { 병원기록:[], 복용기록:[] } } 형태의 맵
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SeniorDetailMap'
 */
router.get("/:name", getSeniorByName);

/**
 * @openapi
 * /api/seniors/{name}/hospitalRecords:
 *   get:
 *     tags: [Seniors]
 *     summary: 이름으로 병원기록만 조회
 *     parameters:
 *       - name: name
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: 병원기록 배열
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/HospitalRecord'
 *   post:
 *     tags: [Seniors]
 *     summary: 노인 이름으로 병원기록 등록
 *     parameters:
 *       - name: name
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/HospitalRecord'
 *           example:
 *             증상: 복통
 *             병원이름: 한빛내과
 *     responses:
 *       201:
 *         description: 등록 성공 메시지와 최신 SeniorDetail 동봉
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageWithSenior'
 *       400:
 *         description: 필수 필드 누락
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorMessage'
 */
router.get("/:name/hospitalRecords", getHospitalRecords);
router.post("/:name/hospitalRecords", addHospitalRecord);

/**
 * @openapi
 * /api/seniors/{name}/medicationRecords:
 *   get:
 *     tags: [Seniors]
 *     summary: 이름으로 복용기록만 조회
 *     parameters:
 *       - name: name
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: 복용기록 배열
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MedicationRecord'
 *   post:
 *     tags: [Seniors]
 *     summary: 노인 이름으로 복용기록 등록
 *     parameters:
 *       - name: name
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MedicationRecord'
 *           example:
 *             약품명: 비스타민
 *             용량: 1정
 *     responses:
 *       201:
 *         description: 등록 성공 메시지와 최신 SeniorDetail 동봉
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageWithSenior'
 *       400:
 *         description: 필수 필드 누락
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorMessage'
 */
router.get("/:name/medicationRecords", getMedicationRecords);
router.post("/:name/medicationRecords", addMedicationRecord);

export default router;
