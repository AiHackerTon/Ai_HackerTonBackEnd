// controllers/caregiversController.js
import caregivers from "../models/caregivers.js";

/**
 * [GET] /api/caregivers
 * 더미 요양사 리스트 반환
 */
export function listCaregivers(req, res) {
  return res.json(caregivers);
}
