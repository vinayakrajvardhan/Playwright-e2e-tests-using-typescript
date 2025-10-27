import {test,expect} from '@playwright/test';
import { time } from 'console';

test("Should load home page with correct title" ,async({page})=>{
   await page.goto("https://katalon-demo-cura.herokuapp.com/")

   await expect(page).toHaveTitle("CURA Healthcare Service")

   await expect(page.locator("//h1")).toHaveText

   // 2. Click on the Make Appointment
        // await page.getByRole("link", { name: "Make Appointment" }).click();
        // await page.getByRole("link", { name: "Make Appointment" }).press("Enter")
        // await page.getByRole("link", { name: "Make Appointment" }).dblclick();
        // await page.getByRole("link", { name: "Make Appointment" }).click({ button: "right" });
        // await page.getByRole("link", { name: "Make Appointment" }).hover()
        await page.getByRole("link", { name: "Make Appointment" }).click();

        await expect(page.getByText("Please login to make")).toBeVisible();

        // Successful login
        await page.getByLabel("Username").clear();
        await page.getByLabel("username").fill("John Doe");
        await page.getByLabel("Password").clear();
        await page.getByLabel("Password").fill("ThisIsNotAPassword");
        await page.getByRole("button", { name: "Login" }).click();
        // await page.getByRole("button", { name: "Login" }).click({ timeout: 10_000});
        await  expect(page.locator("h2")).toHaveText("Make Appointment")

        // Dropdown
        await expect(page.getByLabel("Facility")).toHaveValue("Tokyo CURA Healthcare Center");
        await page.getByLabel("Facility").selectOption('Hongkong CURA Healthcare Center');
        // Select by Label or index
        // await page.getByLabel("Facility").selectOption({ label: "Seoul CURA Healthcare Center" });
        // await page.getByLabel("Facility").selectOption({ index: 0 });

        // Assert the count
        let drpdwnOptionsEle = page.getByLabel("Facility").locator("option");
        await expect(drpdwnOptionsEle).toHaveCount(3);

       // Get all dropdown values
        let listOfDrpdwnElems = await page.getByLabel("Facility").all();

        // for ... of loop
        let listOfOptions = [];

        for (let ele of listOfDrpdwnElems) {
            let eleTxt = await ele.textContent();
            console.log(`>> Option: ${eleTxt}`);
            
        }

        
        // Checkbox
        await expect(page.getByLabel("Apply for hospital readmission")).not.toBeChecked();
        await page.getByLabel("Apply for hospital readmission").check();

        // Radio
        await expect(page.getByRole("radio",{name:"Medicare"})).toBeChecked();
        await page.getByRole("radio",{name:"Medicaid "}).check

         // Date input box
         await page.getByRole("textbox",{name:"Visit Date (Required)"}).click();

         await page.getByRole("textbox",{name:"Visit Date (Required)"}).fill("05/10/2027");

         await page.getByRole("textbox",{name:"Visit Date (Required)"}).press("Enter");
   
        // Comments
       // Multi-line comments input box
        await page.getByRole("textbox", { name: "Comment" }).click();
        await page.getByRole("textbox", { name: "Comment" }).fill("This is a multi-line comments\ncaptured by Playwright codegen!");

        // Button
        await page.getByRole("button", { name: "Book Appointment" }).click();

        // Assertion
        await expect(page.locator("h2")).toContainText("Appointment Confirmation");
        await expect(page.getByRole("link", { name: "Go to Homepage" })).toBeVisible();   





    });



