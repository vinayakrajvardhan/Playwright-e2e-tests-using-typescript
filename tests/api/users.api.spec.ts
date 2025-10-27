import { test, expect, request } from "@playwright/test";
import { log } from "../helpers/logger.js";
import constants from "../../data/constants.json";
import testData from "../../data/test-data.js";

test.describe("REST API Demo", () => {
  // GET Method
  test("Should list users from reqres.in", async ({ request }) => {
    // Make a GET call
    await log("info", `Making a GET call to reqres.in`);
    const res = await request.get(
      `${process.env.REQRES_API_URL}${constants.REQ_RES_ENDPOINTS.GET_USERS_LIST}`,
      {
        headers: {
          "x-api-key": process.env.RES_RES_API_KEY,
        },
      }
    );

    // Assert the status code
    await expect(res.status()).toBe(200);
    await log("info", `The GET call is succesfull with ${res.status()}`);
    let data = await res.json();
    log("info", `List of users: ${JSON.stringify(data)}`);
  });

  // POST Method
  test("Should create a user in reqres.in", async ({ request }) => {
    const res = await request.post(
      `${process.env.REQRES_API_URL}${constants.REQ_RES_ENDPOINTS.POST_USER}`,
      {
        headers: {
          "x-api-key": process.env.RES_RES_API_KEY,
          "Content-Type": "application/json",
        },
        data: testData.postPaylod(),
      }
    );
    // Assert the status code
    await expect(res.status()).toBe(201);
    await log("info", `The POST call is succesfull with ${res.status()}`);
    let data = await res.json();
    log("info", `Response data from post call: ${JSON.stringify(data)}`);
  });
});
