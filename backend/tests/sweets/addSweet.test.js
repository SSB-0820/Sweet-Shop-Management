const mongoose = require("mongoose");
const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const Sweet = require("../../models/Sweet");

beforeAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
});

describe("POST /api/sweets", () => {
    it("should block non-admin user", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "User",
                email: "user@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "user@test.com",
                password: "password123"
            });

        const res = await request(app)
            .post("/api/sweets")
            .set("Authorization", `Bearer ${login.body.token}`)
            .send({
                name: "Ladoo",
                category: "Indian",
                price: 10,
                quantity: 50
            });

        expect(res.statusCode).toBe(403);
    });

    it("should allow admin to add sweet", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Admin",
                email: "admin@test.com",
                password: "password123"
            });

        await User.updateOne(
            { email: "admin@test.com" },
            { role: "admin" }
        );

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "admin@test.com",
                password: "password123"
            });

        const res = await request(app)
            .post("/api/sweets")
            .set("Authorization", `Bearer ${login.body.token}`)
            .send({
                name: "Barfi",
                category: "Indian",
                price: 20,
                quantity: 100
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe("Barfi");
    });
});