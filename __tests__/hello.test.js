const request = require('supertest');
const express = require('express');
const productsRouter = require('../routes/products');

const buildApp = () => {
	const app = express();
	app.use(express.json());
	app.use('/products', productsRouter);
	return app;
};

describe('routes/products', () => {
	let app;

	beforeEach(() => {
		app = buildApp();
	});

	test('GET /products returns product list', async () => {
		const response = await request(app).get('/products');

		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
		expect(response.body).toEqual(
			expect.arrayContaining([
				expect.objectContaining({ id: 1, name: 'Laptop' }),
				expect.objectContaining({ id: 2, name: 'Smartphone' })
			])
		);
	});

	test('GET /products/:id returns one product', async () => {
		const response = await request(app).get('/products/1');

		expect(response.status).toBe(200);
		expect(response.body).toMatchObject({ id: 1, name: 'Laptop' });
	});

	test('GET /products/:id returns 404 for missing product', async () => {
		const response = await request(app).get('/products/999');

		expect(response.status).toBe(404);
		expect(response.body).toEqual({ message: 'Product not found' });
	});

	test('POST /products creates a new product', async () => {
		const newProduct = { name: 'Tablet', price: 399.99, description: 'Portable tablet' };

		const response = await request(app).post('/products').send(newProduct);

		expect(response.status).toBe(201);
		expect(response.body).toMatchObject({ name: 'Tablet', price: 399.99, description: 'Portable tablet' });
		expect(response.body.id).toBeGreaterThan(2);
	});

	test('POST /products returns 400 if name missing or price invalid', async () => {
		const response = await request(app).post('/products').send({ price: 'not-a-number' });

		expect(response.status).toBe(400);
		expect(response.body).toEqual({ message: 'Name and numeric price are required' });
	});

	test('PUT /products/:id updates an existing product', async () => {
		const response = await request(app)
			.put('/products/1')
			.send({ price: 1099.99, description: 'Updated gaming laptop' });

		expect(response.status).toBe(200);
		expect(response.body).toMatchObject({ id: 1, price: 1099.99, description: 'Updated gaming laptop' });
	});

	test('PUT /products/:id returns 404 for missing product', async () => {
		const response = await request(app).put('/products/999').send({ name: 'Missing' });

		expect(response.status).toBe(404);
		expect(response.body).toEqual({ message: 'Product not found' });
	});

	test('PUT /products/:id returns 400 for invalid price', async () => {
		const response = await request(app).put('/products/1').send({ price: 'free' });

		expect(response.status).toBe(400);
		expect(response.body).toEqual({ message: 'Price must be numeric' });
	});

	test('DELETE /products/:id removes an existing product', async () => {
		const response = await request(app).delete('/products/2');

		expect(response.status).toBe(200);
		expect(response.body).toEqual({ message: 'Product deleted' });
	});

	test('DELETE /products/:id returns 404 for missing product', async () => {
		const response = await request(app).delete('/products/999');

		expect(response.status).toBe(404);
		expect(response.body).toEqual({ message: 'Product not found' });
	});
});