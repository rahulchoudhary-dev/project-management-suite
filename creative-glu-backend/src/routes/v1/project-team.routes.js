const express = require('express');
const controller = require('../../controllers/projectTeam.controller');
const auth = require('../../middlewares/auth.middleware');

const router = express.Router();

/**
 * @openapi
 * /api/v1/project-team/{projectId}/members:
 *   get:
 *     summary: List project team members
 *     tags: [ProjectTeam]
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: A list of team members
 * /api/v1/project-team/members:
 *   post:
 *     summary: Add member to project
 *     tags: [ProjectTeam]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [projectId, userId]
 *             properties:
 *               projectId: { type: integer }
 *               userId: { type: integer }
 *               createdBy: { type: integer }
 *     responses:
 *       201:
 *         description: Created
 */
router.get('/:projectId/members', auth, controller.getMembers);
router.post('/members', auth, controller.addMember);

module.exports = router;
