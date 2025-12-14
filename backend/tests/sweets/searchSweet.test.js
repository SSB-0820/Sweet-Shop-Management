const request = require("supertest");
const app = require("../../app");
const Sweet = require("../../models/Sweet");

describe("GET /api/sweets/search", () => {
    it("should search sweets by name", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "SearchUser",
                email: "search@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "search@test.com",
                password: "password123"
            });

        await Sweet.create({
            name: "Gulab Jamun",
            category: "Indian",
            price: 10,
            quantity: 20
        });

        const res = await request(app)
            .get("/api/sweets/search?name=Gulab")
            .set("Authorization", `Bearer ${login.body.token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it("should search sweets by price range", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "SearchUser2",
                email: "search2@test.com",
                password: "password123"
            });

        const login = await request(app)
            .post("/api/auth/login")
            .send({
                email: "search2@test.com",
                password: "password123"
            });

        const res = await request(app)
            .get("/api/sweets/search?min=5&max=15")
            .set("Authorization", `Bearer ${login.body.token}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});