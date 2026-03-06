const express = require('express');
const productsController = require('../../controllers/shopify/products.controller');
const prisma = require('../../lib/prisma');
const router = express.Router();

/**
 * @openapi
 * /api/shopify/products:
 *   get:
 *     summary: Get all products from Shopify
 *     tags:
 *       - Shopify
 *     responses:
 *       200:
 *         description: List of Shopify products
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *       500:
 *         description: Missing environment variables
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/', productsController.getProducts);

/**
 * @openapi
 * /api/shopify/products/get-products-from-db:
 *   get:
 *     summary: Get products from DB
 *     tags:
 *       - Shopify
 *     responses:
 *       200:
 *         description: Products from DB
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 */
router.get('/get-products-from-db', async (req, res) => {
    try {
        console.log('🍌😎😂 Getting products from DB');
        const products = await prisma.product.findMany();
        console.log('🍌😎😂 Products from DB', products);

        let productsData = products.map(product => {
            return {
                title: product.title,
                created_at: product.created_at,
                productType: product.productType,
                status: product.status,
                vendor: product.vendor,
            }
        });


        res.status(200).json({
            success: true,
            message: 'Products from DB',
            data: productsData
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error getting products from DB',
            error: error.message
        });
    }
});

/**
 * @openapi
 * /api/shopify/products/{id}:
 *   get:
 *     summary: Get a product from Shopify
 *     tags:
 *       - Shopify
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the product
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Shopify product
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Missing environment variables
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', productsController.getProductById);

module.exports = router;
