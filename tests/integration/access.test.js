const request = require("supertest");

const app = "http://localhost:3000";

describe("Access Control (INTEGRATION)", () => {

    test("redirects unauthorized users from mechanic dashboard", async () => {
        const response = await request(app).get("/jobs");

        expect(response.status).toBe(302);
        expect(response.headers.location).toBe("/login");
    });

    test("redirects unauthorized users from customer records", async () => {
        const response = await request(app).get("/my-requests");

        expect(response.status).toBe(302);
        expect(response.headers.location).toBe("/login");
    });

    test("loads the website stylesheet", async () => {
        const response = await request(app).get("/css/style.css");

        expect(response.status).toBe(200);
    });

});