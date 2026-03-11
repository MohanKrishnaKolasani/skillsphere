const request = require("supertest");
const app = require("../server");
const chai = require("chai");

const expect = chai.expect;

describe("Users API", () => {
    it("should get all users", async () => {
        const res = await request(app)
            .get("/api/users");
        expect(res.status).to.equal(200);
        expect(res.body).to.be.an("array");

    });

});