const mongoose = require("mongoose");

const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const Sweet = require("../../models/Sweet");

beforeAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
});

describe("POST /api/sweets/:id/purchase", () => {
    it("should decrease quantity when purchased", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Buyer",
                email: "buyer@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "buyer@test.com",
                password: "password123"
            });

        const sweet = await Sweet.create({
            name: "Modak",
            category: "Indian",
            price: 20,
            quantity: 5
        });

        const res = await request(app)
            .post(`/api/sweets/${sweet._id}/purchase`)
            .set("Authorization", `Bearer ${login.body.token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.quantity).toBe(4);
    });

    it("should block purchase if quantity is zero", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Buyer2",
                email: "buyer2@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "buyer2@test.com",
                password: "password123"
            });

        const sweet = await Sweet.create({
            name: "Soan Papdi",
            category: "Indian",
            price: 15,
            quantity: 0
        });

        const res = await request(app)
            .post(`/api/sweets/${sweet._id}/purchase`)
            .set("Authorization", `Bearer ${login.body.token}`);

        expect(res.statusCode).toBe(400);
    });
});