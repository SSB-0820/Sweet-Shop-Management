const request = require("supertest");
const app = require("../../app");
const User = require("../../models/User");
const Sweet = require("../../models/Sweet");

describe("POST /api/sweets/:id/restock", () => {
  it("should block non-admin user", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "User",
        email: "restockuser@test.com",
        password: "password123"
      });

    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "restockuser@test.com",
        password: "password123"
      });

    const sweet = await Sweet.create({
      name: "Kaju Katli",
      category: "Indian",
      price: 40,
      quantity: 10
    });

    const res = await request(app)
      .post(`/api/sweets/${sweet._id}/restock`)
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({ amount: 5 });

    expect(res.statusCode).toBe(403);
  });

  it("should allow admin to restock sweet", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Admin",
        email: "restockadmin@test.com",
        password: "password123"
      });

    await User.updateOne(
      { email: "restockadmin@test.com" },
      { role: "admin" }
    );

    const login = await request(app)
      .post("/api/auth/login")
      .send({
        email: "restockadmin@test.com",
        password: "password123"
      });

    const sweet = await Sweet.create({
      name: "Mysore Pak",
      category: "Indian",
      price: 30,
      quantity: 10
    });

    const res = await request(app)
      .post(`/api/sweets/${sweet._id}/restock`)
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({ amount: 5 });

    expect(res.statusCode).toBe(200);
    expect(res.body.quantity).toBe(15);
  });
});