import { chromium, firefox, webkit } from '@playwright/test';
import { AssertionUtil } from './AssertionUtil';
import fs from 'fs/promises';
import path from 'path';
import { allure } from "allure-playwright"; // for allure report file
const dotenv = require("dotenv"); // for env file read
var fse = require('fs-extra')
var fes = require('fs');
var crypto = require('crypto-js');
var PropertiesReader = require('properties-reader'); // for property file reader
const rootDir = path.join(__dirname, '..');

export class GeneralMethod extends AssertionUtil {
    /* 
       * This method is used to done the cross browser launch;
       * Input = browser name;
       */
    async browserLaunch(browser1) {
        let browser;
        console.log('browser');
        if (browser1 == 'chromium') {
            browser = await chromium.launch();
            console.log('browser launch');
            const context = await browser.newContext();
            const page = await context.newPage();
        }
        else if (browser1 == 'firefox') {
            browser = await firefox.launch();
            console.log('browser launch');
            const context = await browser.newContext();
            const page = await context.newPage();

        }
        else if (browser1 == 'webkit') {
            browser = await webkit.launch();
            console.log('browser launch');
            const context = await browser.newContext();
            const page = await context.newPage();
        }
        console.log('browser return');
        return browser;
    }
    /* 
    * This method is used to done allure report details print;
    * Input = feature and severity;
    */
    async allureReport(feature, suite, severity) {
        allure.feature(feature);
        allure.suite(suite);
        allure.severity(severity);
        allure.parameter("Project", "Phoneix");
    }

    /* 
    * This method is used to done the click action in the Page;
    * Input = Element(id,xpath,css etc);
    */
    async clickElement(element) {
        try {
            await this.elementToVisible(element);
            await element.isEnabled();
            await element.click();
        }
        catch (error) {
            console.log("Error occured in while Click the element.The Error Message is " + error.message);
        }
    };
    async loader(element) {
        await this.elementToVisible(element);
        await this.waitForSelector(element);
    }
    /* 
    * This method is used to launch the new Tab.
    * Input = page;
    */
    async newTab(page) {
        let newPage;
        try {
            newPage = await page.context().newPage();
        }
        catch (error) {
            console.log("Error occured while creating the New Tab.The Error Message is " + error.message);
        }
        return newPage;
    }
    /* 
    * This method is used to switch the new Tab.
    * Input = page;
    */
    async switchTab(page) {
        try {
            await page.bringToFront();
        } catch (error) {
            console.log("Error occured while switching between the Tab.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to select the data from the DropDown by using the value
    * Input =  Element(id,xpath,css etc),data;
    */
    async selectByValue(element, value) {
        try {
            await element.selectOption(value);
        } catch (error) {
            console.log("Error occured while select the data from the element using value.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to select the data from the DropDown by using the index
    * Input =  Element(id,xpath,css etc),data;
    */
    async selectByIndex(element, value) {
        try {
            await element.selectOption({ index: value });
        } catch (error) {
            console.log("Error occured while select the data from the element using index.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to select the data from the DropDown by using the label
    * Input =  Element(id,xpath,css etc),data;
    */
    async selectByLabel(element, value) {
        try {
            await element.selectOption({ label: value });
        } catch (error) {
            console.log("Error occured while select the data from the element using label.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to press the Enter button
    * Input = page;
    */
    async pressEnter(page) {
        try {
            await page.keyboard.press('Enter');
        }
        catch (error) {
            console.log("Error occured while press the Enter Button.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to navigate to Front page
    * Input = page;
    */
    async navigateForward(page) {
        try {
            await page.goForward();
        }
        catch (error) {
            console.log("Error occured while navigate to Forward.The Error Message is " + error.message);
        }
    }
    /*
    * This method is used to navigate to Back page
    * Input = page;
    */
    async navigateBackward(page) {
        try {
            await page.goBack();
        }
        catch (error) {
            console.log("Error occured while navigate to Back.The Error Message is " + error.message);
        }
    }
    /*
    * This method is used to refresh the current page
    * Input = page;
    */
    async refresh(page) {
        try {
            await page.reload();
        } catch (error) {
            console.log("Error occured while refresh the Current page.The Error Message is " + error.message);
        }
    }
    async clear(element) {
        await element.clear();
    }
    /*
    * This method is used to launch the Url
    * Input = page,url_data;
    */
    async launchUrl(page, url) {
        try {
            await page.goto(url);
        } catch (error) {
            console.log("Error occured while launch the url.The Error Message is " + error.message);
        }
    }
    /*
    * This method is used get the Text from the element
    * Input = Element(id,xpath,css etc);
    */
    async getText(element) {
        let text;
        try {
            text = await element.textContent();
        } catch (error) {
            console.log("Error occured while get the Text from the element.The Error Message is " + error.message);
        }
        return text;
    }
    /*
    * This method is used close the page
    * Input = page;
    */
    async closePage(page) {
        try {
            await page.close();
        } catch (error) {
            console.log("Error occured while close the Page.The Error Message is " + error.message);
        }

    }
    /*
    * This method is used close the browser
    * Input = Browser;
    */
    async closebrowser(browser) {
        try {
            await browser.close();
        } catch (error) {
            console.log("Error occured while close the Browser.The Error Message is " + error.message);
        }

    }
    /*
    * This method is used get the color in the Hex value
    * Input = page, Element(id,xpath,css etc);
    */
    async getElementColor(page, element) {
        let color;
        try {
            color = await page.querySelector(element).evaluate(() => {
                let computedStyle = window.getComputedStyle(this);
                return computedStyle.getPropertyValue("color");
            });
        }
        catch (error) {
            console.log("Error occured while get the color from the element.The Error Message is " + error.message);
        }
        return color;
    }
    /*
    * This method is used to wait the page till the element is Visible
    * Input = page, Element(id,xpath,css etc);
    */
    async elementToVisible(element) {
        try {
            await element.waitFor({ state: "visible" });
        } catch (error) {
            console.log("Error occured while waiting for the element to Visible.The Error Message is " + error.message);
        }

    }
    async waitForPageToLoad(page) {
        await page.waitForLoadState('networkidle');
    }
    /*
    * This method is used to clear and fill the textbox with Data;
    * Input =  Element(id,xpath,css etc), Data;
    */
    async sendKeys(element, text) {
        try {
            await this.elementToVisible(element);
            await element.isEnabled();
            await element.fill(''); //Clear the text box
            await element.fill(text);
        }
        catch (error) {
            console.log("Error occured while enter the text. The Error Message is " + error.message);
        }
    }
    /*
    * This method is used to get the current Url of the Page;
    * Input = Page;
    */
    async getCurrentUrl(page) {
        let url;
        try {
            url = await page.url();
        } catch (error) {
            console.log("Error occured while get the page current Url. The Error Message is " + error.message);
        }
        return url;
    }
    /*
    * This method is used to get the current title of the Page;
    * Input = Page;
    */
    async getPageTitle(page) {
        let title;
        try {
            title = await page.title();
        } catch (error) {
            console.log("Error occured while get the page current title. The Error Message is " + error.message);
        }
        return title;
    }
    /*
    * This method is used to read the particular data from the properties file;
    * Input = value;
    */
    readProperties(value) {
        let data
        try {
            var properties = PropertiesReader('config.properties');
            data = properties.get(value);
        } catch (error) {
            console.log("Error occured while get the particular data from Property file. The Error Message is " + error.message);
        }
        return data;
    }
    /*
    * This method is used to read the data from the properties file;
    * Input = Path of the File;
    */
    loadProperties(filepath) {
        let properties;
        try {
            properties = PropertiesReader(filepath);
        } catch (error) {
            console.log("Error occured while get the particular data from Property file. The Error Message is " + error.message);
        }
        return properties;
    }
    /*
    * This method is used to get the Current Time;
    * Input = Page;
    */
    async getCurrentTime(page) {
        let currentTime;
        try {
            currentTime = await page.evaluate(() => new Date().toLocaleTimeString());
        }
        catch (error) {
            console.log("Error occured while get the Current Time. The Error Message is " + error.message);
        }
        return currentTime;
    }
    /*
    * This method is used to get the Current TimeStamp;
    * Input = Page;
    */
    async getTimeStamp(page) {
        let timeStamp;
        try {
            timeStamp = await page.evaluate(() => new Date().getTime());
        } catch (error) {
            console.log("Error occured while get the Current TimeStamp. The Error Message is " + error.message);
        }
        return timeStamp;
    }
    /*
    * This method is used to Encrypt the given data;
    * Input = Data;
    */
    encryptData(data) {
        let encryptdata;
        try {
            encryptdata = crypto.AES.encrypt(data, 'qwerty');
        }
        catch (error) {
            console.log("Error occured while Encrypt the data. The Error Message is " + error.message);
        }
        return encryptdata;

    }
    /*
    * This method is used to Decrypt the given data;
    * Input = Page;
    */
    decryptData(data) {
        var decrypted;
        try {
            decrypted = crypto.AES.decrypt(data, 'qwerty');
            decrypted = decrypted.toString(crypto.enc.Utf8);
        } catch (error) {
            console.log("Error occured while get Decrypt the data. The Error Message is " + error.message);
        }
        return decrypted;

    }
    /* 
    * This method is used to move the new Tab.
    * Input = page;
    */
    async moveTab(page) {
        try {
            await page.keyboard.press('Alt + Tab');
        } catch (error) {
            console.log("Error occured while move between the Tab.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to accept the alert message.    
    */
    async alertAccept() {
        // Verify type of dialog
        expect(dialog.type()).toContain('confirm');

        // Verify Dialog Message
        expect(dialog.message()).toContain('Do you want to save changes?');

        //Click on OK Button
        await dialog.accept();
    }
    /* 
    * This method is used to dismiss the alert message.    
    */
    async alertDismiss() {
        // Verify type of dialog
        expect(dialog.type()).toContain('confirm');

        // Verify Dialog Message
        expect(dialog.message()).toContain('Do you want to save changes?');

        //Click on OK Button
        await dialog.alertDismiss();
    }
    /* 
    * This method is used to Scroll the page.    
    */
    async scrolltoElement(page) {
        try {
            await page.scrollIntoViewIfNeeded();
        } catch (error) {
            console.log("Error occured while scroll the element.The Error Message is " + error.message);
        }
    }
    /* 
    * This method is used to drag and drop the value.    
    */
    async dragandDrop(page, src, dest) {

        if (src && dest) {
            await page.locator(src).dragTo(page.locator(dest));
            console.log('drog and drop');
        }
        else {
            throw new Error("No element")
        }
    }
    /* 
    * This method is used highlightElement.    
    */
    async highlightElement(page, elementId, Color) {
        const element = await page.waitForSelector(elementId);
        const color = await element.style.backgroundColor;
        return color;
    }
    /* 
    * This method is used handle the current window details.    
    */
    async getCurrentWindowHandle(page) {
        const [newWindow] = await Promise.all([
            //page.waitforEvent("tab"),
            this.newTab(page)
            //page.element_Id.click() //the element which has generate a new page 
        ]);
        console.log(newWindow.this.getCurrentUrl());
        return newWindow;
    }
    /*
        This function creates a new browser window and navigates to a specified URL.
        It then waits for the page to load and logs the page title to the console.
        Finally, it closes the browser window.
        */
    async handleWindow() {

        const browser = await chromium.launch();
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://www.example.com');
        await page.waitForLoadState('networkidle');
        console.log(await page.title());
        await browser.close();
    }
    /*
    * This method is used to delete the files in the folder.
    * Input = path;
    */
    async deleteAllFilesInDir(dirPath) {
        try {
            const files = await fs.readdir(dirPath);

            const deleteFilePromises = files.map(file =>
                fs.unlink(path.join(dirPath, file)),
                fes.rmSync("./allure-results/history", { recursive: true, force: true }),
                console.log('The folder name  is deleted')
            );

            await Promise.all(deleteFilePromises);
        } catch (err) {
            console.log(err);
        }
    }

    /*
    * This method is used to delete the particular file in the folder.
    * Input = path;
    */
    async deleteSingleFile(path) {
        try {
            await fs.unlink(path);
        }
        catch (error) {
            console.log("Error occured while deleting the file.The Error Message is " + error.message);
        }
    }
    /*
    * This method is used to move file from one folder to the another.
    * Input = page;
    */

    async filemove() {
        fse.move('./allure-report/history', './allure-results/history', function (err) {
            if (err) return console.error(err)
            console.log("success!")
        })
    }

    /*
    * This method is used to Change the Video Name.
    * Input = path of the video, title of the test;
    */
    /**
  * This method is to change the video file name from the folder;
  * @param {*} path
  * @param {*} title
  */
    async videoFileNameChange(path, title) {

        fs.rename(path, "videos/" + title + ".webm", (
            async () => await console.log("File rename")
        ))
    }

    async videoFileNameChange1(path, title) {

        var old_path = `${rootDir}/` + path.toString();
        var new_path = `${rootDir}/videos/` + title.toString() + '.webm';

        console.log(old_path);
        console.log(new_path);
        await fs.rename(old_path, new_path, (error) => {
            if (error) {
                console.log(error.message);
            }
            else {
                console.log('changed')
            }
        })

    }
    /*
     * This method is used to split the word using the particular sign.
     * Input = text , sign;
     */
    splitValue(value, sign) {
        const val = value.split(sign);
        return val;
    }
    /*
    *This method is asseration part
    */
    async getText(element) {
        let text;
        try {
            text = await element.textContent();
        } catch (error) {
            console.log("Error occurred while get the Text from the element.The Error Message is " + error.message);
        }
        return text;
    }
    //common alert method

    async alertCapture(act_alert, alert_type, successelement, warningeleement, alertcloseelement) {


        switch (alert_type) {
            case alert_type = 'warning':
                let expMessage = await this.getText(warningeleement);
                expMessage = expMessage.trim();
                console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
                await this.toBeEqual(expMessage, act_alert);
                //await this.page.waitForTimeout(1000);
                await this.clickElement(alertcloseelement);
                break;
            case alert_type = 'successful':
                //let alertMessageText=await page.locator("//h4[@class='text-green']")
                let expMessage1 = await this.getText(successelement);
                expMessage1 = expMessage1.trim();
                console.log('The exp message is -' + expMessage1 + '. and act message -' + act_alert + '.');
                await this.toBeEqual(expMessage1, act_alert);
                //await this.page.waitForTimeout(1000);
                await this.clickElement(alertcloseelement);
                break;
            case alert_type = 'information':
                let expMessage2 = await this.getText(successelement);
                expMessage2 = expMessage2.split(":");
                let value = expMessage2[0];
                console.log("splitedvalue:" + value);
                expMessage2 = value.trim();
                console.log('The exp message is -' + expMessage2 + '. and act message -' + act_alert + '.');
                await this.toBeEqual(expMessage2, act_alert);
                //await this.page.waitForTimeout(1000);
                await this.clickElement(alertcloseelement);   
                break;
        }
    }



    /*
     * This method is used to update the value in Environment file.
     * Input = Header , Text;
     */
    updateEnvFile(parameterName, parameterValue) {
        try {
            console.log(parameterName, parameterValue);
            fes.readFile(".env", "utf8", (err, envContent) => {
                if (err) {
                    console.error("Error reading .env file:", err);
                    return;
                }

                const envConfig = dotenv.parse(envContent);

                // Update the specific parameter value
                envConfig[parameterName] = parameterValue;

                // Convert the object back to a string
                const updatedEnvConfig = Object.entries(envConfig)
                    .map(([key, value]) => `${key}=${value}`)
                    .join("\n");

                // Write the updated content back to the .env file
                fes.writeFile(".env", updatedEnvConfig, (err) => {
                    if (err) {
                        console.error("Error updating .env file:", err);
                    } else {
                        console.log(`Successfully updated ${parameterName} in .env file.`);
                    }
                });
            });
        }
        catch (e) {
            console.log(e);
        }
    }
    /*
     * This method is used to update the Properties Text
     * Input = Header , Text;
     */
    writepropertiesfile(propertyToUpdate, newValue) {
        try {

            const filename = "config.properties";

            // Read the content of the property file
            fes.readFile(filename, "utf8", (err, data) => {
                if (err) {
                    console.error("Error reading the file:", err);
                    return;
                }

                // Replace the property's value in the data
                const updatedData = data.replace(
                    new RegExp(`${propertyToUpdate}=.*`),
                    `${propertyToUpdate}=${newValue}`
                );

                // Write the updated content back to the property file
                fes.writeFile(filename, updatedData, "utf8", (err) => {
                    if (err) {
                        console.error("Error writing to the file:", err);
                        return;
                    }

                    console.log(`Successfully updated the value of ${propertyToUpdate}.`);
                });
            });
        }
        catch (e) {
            console.log(e.message);
        }
    }

}
