import { type FullConfig } from "@playwright/test";
import path from "path";
import fs from "fs";

export default async function globalSetup(config: FullConfig) {
  if (process.env.RuNNER?.toUpperCase() === "LOCAL") {
    console.log(`[INFO]: Detecting local runs..`);
    // Delete allure results

    const resultsDir = path.resolve(process.cwd(), "allure-results");
    console.log(`>> resultsDir: ${resultsDir}`);

    if (fs.existsSync(resultsDir)) {
      fs.rmSync(resultsDir, { recursive: true, force: true });
      console.log(`[INFO]: Allure results deleted`);
    }
    console.log(`[INFO]: Completed the global setup...`);
  }
  console.log(`[INFO]: Completed the global setup...`);

  // All other one-off tasks go here...

  // Set the login cookie global variable
  process.env.LOGIN_COOKIES = undefined;
}
