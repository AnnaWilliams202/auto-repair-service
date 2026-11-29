const request = require("supertest");

const app = "http://localhost:3000";

describe("Website Routes (INTEGRATION)", () => {

    test("loads the homepage", async () => {
        const response = await request(app).get("/");
        expect(response.status).toBe(200);
    });

    test("loads the About page", async () => {
        const response = await request(app).get("/about");
        expect(response.status).toBe(200);
    });

    test("loads the Services page", async () => {
        const response = await request(app).get("/services");
        expect(response.status).toBe(200);
    });

    test("loads the Contact page", async () => {
        const response = await request(app).get("/contact");
        expect(response.status).toBe(200);
    });

    test("loads the Login page", async () => {
        const response = await request(app).get("/login");
        expect(response.status).toBe(200);
    });

    test("loads the Registration page", async () => {
        const response = await request(app).get("/register");
        expect(response.status).toBe(200);
    });

    test("returns 404 for an invalid route", async () => {
        const response = await request(app).get("/invalid-page");
        expect(response.status).toBe(404);
    });

});