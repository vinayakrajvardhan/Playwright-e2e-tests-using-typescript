import BasePage from "./base.page";
import { type Page, expect } from "@playwright/test";
import { log } from "../helpers/logger.js";     


export default class HomePage extends BasePage{
    // Constructor
    constructor(page:Page){
        super(page);
    }

    /** Elements */
    get userNameInputBox(){
        return this.page.getByRole("textbox", { name: "Email:" });
    }

    get passwordInputBox(){
        return this.page.getByRole("textbox", { name: "Password:" });
    }
    
    get loginBtn(){
        return this.page.getByRole("button", {name: "log in"});
    }

    /** Page Actions */
    async loginToNopeCommerceApp(url:string, username:string,password:string){
        await log("info", `Login to ${url}`);
        await this.navigateTo(url);
        await this.typeInfo(this.userNameInputBox, username);
        await this.typeInfo(this.passwordInputBox, password);
        await this.click(this.loginBtn);

        // Assert the URL
        await expect(this.page).toHaveURL(`${process.env.NOP_APP_URL}admin/`);
        await log("info", `Home Page is successfully launched`);
    }
}