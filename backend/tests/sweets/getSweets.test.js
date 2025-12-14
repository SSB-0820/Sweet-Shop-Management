const request = require("supertest");
const app = require("../../app");

describe("GET /api/sweets", () => {
    it("should block access without token", async () => {
        const res = await request(app).get("/api/sweets");
        expect(res.statusCode).toBe(401);
    });

    it("should return sweets list with token", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Sweet User",
                email: "sweet@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "sweet@test.com",
                password: "password123"
            });

        const token = login.body.token;

        const res = await request(app)
            .get("/api/sweets")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});