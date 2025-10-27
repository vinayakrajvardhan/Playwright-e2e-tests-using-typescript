import { test, expect } from "@playwright/test";
import TestData from "../../data/test-data.js";

const makeApptTestData = TestData.makeAppoinmnettestData(); // -> Returns 3 objects of test data

// Access the data
for (const apptData of makeApptTestData) {
  test.describe("Make Appointment", () => {
    test.beforeEach("Login with valid creds", async ({ page }) => {
      // 1. Launch URL and assert title and header
      await page.goto(`${process.env.TEST_APP_URL}`);
      await expect(page).toHaveTitle("CURA Healthcare Service");
      await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

      // 2. Click on the Make Appointment
      await page.getByRole("link", { name: "Make Appointment" }).click();
      await expect(page.getByText("Please login to make")).toBeVisible();



      // Successful login
      await page.getByLabel("Username").fill(`${process.env.TEST_USER_NAME}`);
      await page.getByLabel("Password").fill(`${process.env.TEST_PASSWORD}`);
      await page.getByRole("button", { name: "Login" }).click();

      // Get and store the login cookies in a global variable
      const cookies =  await page.context().cookies();
      process.env.LOGIN_COOKIES = JSON.stringify(cookies);
      console.log(`>> Stored login cookies: ${process.env.LOGIN_COOKIES}`);

      // Assert a text
      await expect(page.locator("h2")).toContainText("Make Appointment");
    });

    test(`${apptData.testId}: Should make an appointment with non-default values`, async ({
      page,
    }, testInfo) => {
      // console.log(`>> Current config \n: ${JSON.stringify(testInfo.config)}`);

      // Access the login cookies
      console.log(`>> Login cookies: ${process.env.LOGIN_COOKIES}`);
      // Dropdown
      await page.getByLabel("Facility").selectOption(apptData.facility);

      // Checkbox
      await page.getByText("Apply for hospital readmission").click();

      // Radio button
      await page.getByText(apptData.hcp).click();

      // Date input box
      await page
        .getByRole("textbox", { name: "Visit Date (Required)" })
        .click();
      await page
        .getByRole("textbox", { name: "Visit Date (Required)" })
        .fill(apptData.visitDt);
      await page
        .getByRole("textbox", { name: "Visit Date (Required)" })
        .press("Enter");

      // Multi-line comments input box
      await page.getByRole("textbox", { name: "Comment" }).click();
      await page
        .getByRole("textbox", { name: "Comment" })
        .fill("This is a multi-line comments\ncaptured by Playwright codegen!");

      // Button
      await page.getByRole("button", { name: "Book Appointment" }).click();

      // Assertion
      await expect(page.locator("h2")).toContainText(
        "Appointment Confirmation"
      );
      await expect(
        page.getByRole("link", { name: "Go to Homepage" })
      ).toBeVisible();
    });

    // More tests go here ...
  });
}
