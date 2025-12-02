import { GeneralMethod } from '../utility/GeneralUtil';
const { ExcelData } = require('../utility/ExcelUtil');

var excel = new ExcelData();
export class LoginPage extends GeneralMethod {

    constructor(page) {
        super();
        this.page = page;
        this.ssologin=page.locator('//button[normalize-space()="Login with SSO"]');
        this.ssologinconnect=page.locator('//input[@id="login.submit.id"]');
        this.localButton = page.locator('xpath=//span[contains(text(),"Login with Windows Credentials")]');
        this.usernameTextbox = page.locator('#userName');
        this.passwordTextbox = page.locator('//*[@id="password"]');
        this.loginButton = page.locator('//span[normalize-space()="Next"]');
        this.clickonlaunchbutton=page.locator('//mat-label[@translate="LABEL.LAUNCH"]');
        this.anotheridentity=page.locator('//a[contains(text(),"Use another identity")]');
        this.usernameTextbox=page.locator("//input[@id='username']");
        this.passwordTextbox=page.locator("//input[@id='password']");
    
    }

    async loginWithVaildCredentials() {
        await this.clickElement(this.ssologin);
        console.log("Web SSo login clikced");
       // await this.clickElement(this.anotheridentity);
        console.log("Web user identity clikced");
        await this.sendKeys(this.usernameTextbox, "V1464233");//OINSVC-Phoenix-Quali
         console.log("user name entered");
         await this.sendKeys(this.passwordTextbox, "Saint@9099");//uVLPG4xMbedhmzcKwD0Uh09phI8
         console.log("password entered");
        await this.clickElement(this.ssologinconnect);

        // await this.clickElement(this.loginButton);
        // await this.clickElement(this.clickonlaunchbutton);
        //await this.sendKeys(this.usernameTextbox, this.decryptData(excel.readData(0, 0, "Data")));
        //await this.sendKeys(this.passwordTextbox, this.decryptData(excel.readData(0, 1, "Data")));
    }
}


