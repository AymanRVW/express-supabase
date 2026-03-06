
const express = require('express');
const router = express.Router();

/**
 * @openapi
 * /api/test:
 *   get:
 *     summary: Test endpoint
 *     tags:
 *       - Test
 *     responses:
 *       200:
 *         description: Test endpoint
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
router.get('/', (req, res) => {
    console.log('Test endpoint 🍌😎😂');
    res.status(200).json({ success: true, message: 'Test endpoint' });
});

module.exports = router;