/* eslint-disable @typescript-eslint/typedef */
import request from "supertest";
import { expect, it, describe, beforeEach, vi, Mock } from "vitest";
import app from "../../../api/src/index";
import { getConnection, queryDatabase } from "../../../api/src/services/databaseService";

vi.mock("../../../api/src/services/databaseService");

describe("API endpoints", () => {
    beforeEach(() => {
        process.env.JWT_SECRET_KEY = "test";
    });

    it("should return a 200 status for root endpoint", async () => {
        //  Act /Arrange
        const res = await request(app).get("/");

        // Assert
        expect(res.status).toEqual(200);
        expect(res.text).toEqual("Hello, this is a simple webshop API.");
    });

  it("should return a 400 for an invalid login", async () => {
    //  Act /Arrange
    (getConnection as Mock).mockResolvedValueOnce({
      release: vi.fn(),
    });
    (queryDatabase as Mock).mockResolvedValueOnce([]);

    it("should return a 200 status for root endpoint", async () => {
        //  Act /Arrange
        const res = await request(app).get("/");

        // Assert
        expect(res.status).toEqual(200);
        expect(res.text).toEqual("Hello, this is a simple webshop API.");
    });

    it("should return a 400 for an invalid login", async () => {
        //  Act /Arrange
        (getConnection as vi.Mock).mockResolvedValueOnce({
            release: vi.fn(),
        });
        (queryDatabase as vi.Mock).mockResolvedValueOnce([]);

        const res = await request(app)
            .post("/users/login")
            .send({ email: "xyz@sadfjak.com", password: "2342388" })
            .set("Content-Type", "application/json")
            .set("Accept", "application/json");

        //Assert
        expect(res.status).toEqual(400);
        expect(res.body.message).toEqual("User not found");
    });

    //   it("should return a 200 for a valid login", async () => {
    //     // Arrange
    //     const mockUser = {
    //       id: 2,
    //       email: "matin@gmail.com",
    //       password: bcrypt.hashSync("M27452745", 4), // Ensure the hashed password matches
    //     };
    //     (getConnection as vi.Mock).mockResolvedValueOnce({
    //       release: vi.fn(),
    //     });
    //     (queryDatabase as vi.Mock).mockResolvedValueOnce([mockUser]);

    //     const res:any = await request(app)
    //       .post("/users/login")
    //       .send({ email: "matin@gmail.com", password: "M27452745" })
    //       .set("Content-Type", "application/json")
    //       .set("Accept", "application/json");

    //     // Act / Assert
    //     expect(res.status).toEqual(200);
    //     expect(res.body).toHaveProperty("token");
    //   });
});
