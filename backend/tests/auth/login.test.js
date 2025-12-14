const request = require("supertest");
const app = require("../../app");

describe("POST /api/auth/login", () => {
    it("should login user and return token", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Login User",
                email: "login@test.com",
                password: "password123"
            });

        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "login@test.com",
                password: "password123"
            });

        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBeDefined();
    });
});