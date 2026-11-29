const request = require("supertest");

const app = "http://localhost:3000";

describe("Concurrent Requests (INTEGRATION)", () => {

    test("handles 10 simultaneous homepage requests", async () => {
        const requests = Array.from({ length: 10 }, () =>
            request(app).get("/")
        );

        const responses = await Promise.all(requests);

        responses.forEach(response => {
            expect(response.status).toBe(200);
        });
    });

    test("handles 10 simultaneous login page requests", async () => {
        const requests = Array.from({ length: 10 }, () =>
            request(app).get("/login")
        );

        const responses = await Promise.all(requests);

        responses.forEach(response => {
            expect(response.status).toBe(200);
        });
    });

});