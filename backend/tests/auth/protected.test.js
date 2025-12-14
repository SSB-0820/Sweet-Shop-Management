const request = require("supertest");
const app = require("../../app");

describe("GET /api/auth/me", () => {
    it("should block access without token", async () => {
        const res = await request(app).get("/api/auth/me");
        expect(res.statusCode).toBe(401);
    });

    it("should allow access with valid token", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Protected User",
                email: "protected@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "protected@test.com",
                password: "password123"
            });

        const token = login.body.token;

        const res = await request(app)
            .get("/api/auth/me")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.user).toBeDefined();
    });
});