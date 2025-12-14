const mongoose = require("mongoose");

const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const Sweet = require("../../models/Sweet");

beforeAll(async () => {
    await User.deleteMany({});
    await Sweet.deleteMany({});
});

describe("DELETE /api/sweets/:id", () => {
    it("should block non-admin user", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "User",
                email: "u2@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "u2@test.com",
                password: "password123"
            });

        const sweet = await Sweet.create({
            name: "Rasgulla",
            category: "Indian",
            price: 15,
            quantity: 40
        });

        const res = await request(app)
            .delete(`/api/sweets/${sweet._id}`)
            .set("Authorization", `Bearer ${login.body.token}`);

        expect(res.statusCode).toBe(403);
    });

    it("should allow admin to delete sweet", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Admin",
                email: "admin3@test.com",
                password: "password123"
            });

        await User.updateOne(
            { email: "admin3@test.com" },
            { role: "admin" }
        );

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "admin3@test.com",
                password: "password123"
            });

        const sweet = await Sweet.create({
            name: "Jalebi",
            category: "Indian",
            price: 25,
            quantity: 60
        });

        const res = await request(app)
            .delete(`/api/sweets/${sweet._id}`)
            .set("Authorization", `Bearer ${login.body.token}`);

        expect(res.statusCode).toBe(200);
    });
});