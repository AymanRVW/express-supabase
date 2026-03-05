const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const swaggerSpec = require('./config/swagger');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Server health details
 */
app.get('/health', (_req, res) => {
  console.log('Health check endpoint');
  res.status(200).json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', apiRoutes);
app.use(errorHandler);

module.exports = app;
