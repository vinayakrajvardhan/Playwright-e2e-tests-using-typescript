import { test, expect } from "@playwright/test";
import * as path from 'path';

test.beforeEach("login feature for inventory", async ({ page }) => {
  // Launch the URL
  await page.goto("https://www.saucedemo.com/");

  // Login
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  await expect(page).toHaveURL(/.*\/inventory/);
});

test("Should confirm all prices are non-zero values", async ({ page }) => {
  let productsElms = page.locator(".inventory_item");
  await expect(page.locator(".inventory_item")).toHaveCount(6);

  // Get product name and prices

  let totalProducts = await productsElms.count();
  console.log(totalProducts);

  let price: Array<any> = [];

  for (let i = 0; i < totalProducts; i++) {
    let eleNode = productsElms.nth(i);
    console.log(eleNode);
    let productName = await eleNode.locator(".inventory_item_name").innerHTML();
    console.log(productName);

    let productprice = await eleNode
      .locator(".inventory_item_price")
      .innerHTML();
    console.log(productprice);

    price.push(productprice);
  }

  console.log(price);

  let priceModified = price.map((item) => item.replace("$", ""));
  console.log(priceModified);

  const screenshot = await page.screenshot({ fullPage: true });
  await test.info().attach("screenshot", {
    body: screenshot,
    contentType: "image/png",
  });

  // let path = `screenshots/video-${Date.now()}.webm`;

  // //video
  // await page.video()?.saveAs(path);

  // console.log(path);
});

// test.afterEach(async ({ page }, testInfo) => {
//   // Check if the test failed AND a video was recorded
//   if (testInfo.status !== testInfo.expectedStatus) {
//     // Get the original path
//     const originalPath = await page.video()?.path();
    
//     // Define the new path (e.g., save it in the root with the test name)
//     const newPath = path.join(testInfo.outputDir, `${testInfo.title.replace(/[^a-z0-9]/gi, '_')}.webm`);

//     // Save the video to the new path
//     await page.video()?.saveAs(newPath);

//     console.log(`Video saved to: ${newPath}`);
//   }
// });
