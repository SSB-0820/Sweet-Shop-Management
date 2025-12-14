const mongoose = require("mongoose");
require("dotenv").config();
const request = require("supertest");
const app = require("../../app");

beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe("POST /api/auth/register", () => {
    it("should register a new user", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "test@example.com",
                password: "password123"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.email).toBe("test@example.com");
    });
});