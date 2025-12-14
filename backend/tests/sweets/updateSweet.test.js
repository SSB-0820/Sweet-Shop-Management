const mongoose = require("mongoose");

const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const Sweet = require("../../models/Sweet");

beforeAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
});

describe("PUT /api/sweets/:id", () => {
    it("should block non-admin user", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "User",
                email: "u1@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "u1@test.com",
                password: "password123"
            });

        const sweet = await Sweet.create({
            name: "Peda",
            category: "Indian",
            price: 10,
            quantity: 20
        });

        const res = await request(app)
            .put(`/api/sweets/${sweet._id}`)
            .set("Authorization", `Bearer ${login.body.token}`)
            .send({ price: 15 });

        expect(res.statusCode).toBe(403);
    });

    it("should allow admin to update sweet", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Admin",
                email: "admin2@test.com",
                password: "password123"
            });

        await User.updateOne(
            { email: "admin2@test.com" },
            { role: "admin" }
        );

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "admin2@test.com",
                password: "password123"
            });

        const sweet = await Sweet.create({
            name: "Halwa",
            category: "Indian",
            price: 30,
            quantity: 50
        });

        const res = await request(app)
            .put(`/api/sweets/${sweet._id}`)
            .set("Authorization", `Bearer ${login.body.token}`)
            .send({ price: 35 });

        expect(res.statusCode).toBe(200);
        expect(res.body.price).toBe(35);
    });
});