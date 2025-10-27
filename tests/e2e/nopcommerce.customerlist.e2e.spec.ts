import { test, expect } from "@playwright/test";
import { log } from "../helpers/logger.js";
import HomePage from "../page-objects/nopcommerce.home.page.js";
import CustList from "../page-objects/nopcommerce.customerlist.page copy.js";

// Simple test to verify the login functionality
test("login to ecommerce app", async ({ page }, testInfo) => {
  // Env Config
  const envConfig = testInfo.project.use as any;

  const homePage = new HomePage(page);

  await homePage.loginToNopeCommerceApp(
    process.env.NOP_APP_URL,
    process.env.NOP_USER_NAME,
    process.env.NOP_PASSWORD
  );

  /**2. Login to web */

  await homePage.loginToNopeCommerceApp(
    envConfig.nopCommerceWeb,
    process.env.NOP_COMMERCE_TEST_USERNAME,
    process.env.NOP_COMMERCE_TEST_PASSWORD
  );

  /** 3. Customer search */
  const USER_DATA = {
    firstName: "Alex",
    lastName: "Thomas",
  };
  const customerListPage = new CustList(page);
  await customerListPage.goToCustomerListPage(
    `${envConfig.nopCommerceWeb}/Admin/Customer/List`
  );

  // Iterate over the list of users

  let customerNotFound = await customerListPage.searchAndConfirmUser(
    USER_DATA.firstName,
    USER_DATA.lastName
  );

  if (customerNotFound) {
    await log(
      "warn",
      `The giver user: ${USER_DATA.firstName} ${USER_DATA.lastName} could not found in the portal`
    );
  } else {
    await log(
      "info",
      `The giver user: ${USER_DATA.firstName} ${USER_DATA.lastName} found in the portal`
    );
  }
});
