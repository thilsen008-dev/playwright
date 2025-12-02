/**@author: Senthil**/
const { expect } = require('@playwright/test');
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { QueryProductionModule } from '../ProductionPlanning/Query_Productionpage';

var general, assert;
let rowClicked = false;
let query = new QueryProductionModule();

export class ProductionOrderConfirmation extends GeneralMethod {
    constructor(page) {
        super();

        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        //Production Order Confirmation
        this.searchBtn = page.locator("//button/span[contains(text(),'Search')]");
        this.clearBtn = page.locator("//button[@type='button' and contains(@class, 'btn-outline-danger')]");
        this.validFromIpf = page.locator("//input[@id='fromdate']");
        this.validToIpf = page.locator("//input[@id='toDate']");
        this.planOrderDrpDwn = page.locator("//p-dropdown[@placeholder='Select Plan Order']");
        this.planOrderIpf = page.locator("//input[@id='autocomplete']");
        this.materialTypeDrpDwn = page.locator("//p-dropdown[@placeholder='Select Material Type']");
        this.tabpannelAccordianBtn = page.locator("(//*[@role='tabpanel']//button[contains(@class,'accordion-button')])[1]");
        this.confirmationConsumptionBtn = page.locator("(//a[@title='Confirmation and consumption'])[1]");
        this.saveBtn = page.locator("//*[@role='tabpanel']//button[@class='btn btn-primary btn-elevate']");

        // error msg
        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        //this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

    }

    async clickOnclear() {
        await this.clickElement(this.clearBtn);
    }
    async clickOnSearch() {

        await this.clickElement(this.searchBtn);
        await this.page.waitForTimeout(1000);
    }
    async clickOnSave() {

        await this.clickElement(this.saveBtn);
    }
    async clickConfirmationConsumption() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.confirmationConsumptionBtn);
    }
    async clickTabPannelAccordian() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.tabpannelAccordianBtn);
    }

    async searchConOrder() {
        await this.sendKeys(this.planOrderIpf, "300000000192");
        await this.page.waitForTimeout(1000);
    }
    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async selectBatchEnabledMaterial() {

        const batchBtn = "//*[@title='Available batch'][1]";
        var isVisible = await this.page.locator(batchBtn).isVisible();
        try {
            await this.page.waitForTimeout(1000);
            const TextContent = await this.page.locator('//em[@style="color: yellow;"]/following-sibling::span').allTextContents()
            console.log("Text content", TextContent);
            await this.page.waitForTimeout(1000);
            const RequiredQty = TextContent.map(item => {
                const numericPart = item.split(' ')[1].replace(/[^\d.-]/g, '');
                return Math.abs(parseFloat(numericPart));
            });
            console.log(RequiredQty);

            for (let i = 0; i < RequiredQty.length; i++) {
                var value = RequiredQty[i];
                await this.page.waitForTimeout(1000);
                const batchXpath = `(//*[@title="Available batch"])[${i + 1}]`;

                const closeXpath = "//button[span[text()='Close']]";
                await this.page.locator(batchXpath).click();
                await this.page.waitForTimeout(1000);

                const NoRecordsFoundXpath = "//*[@class='modal-body']//tbody/tr[1]/td[1]";
                var noData = await this.page.locator(NoRecordsFoundXpath).textContent();
                console.log("In dialog if No Records", noData);

                if (noData == "No Records Found") {
                    await this.page.locator(closeXpath).click();

                } else {
                    //In Batch selection dialog table
                    const tablerow = await this.page.locator("//*[@class='modal-body']//tbody/tr/td[6]").count();

                    for (let j = 1; j <= tablerow; j++) {
                        const availableQty = await this.page.locator(`//*[@class="modal-body"]//tbody/tr[${j}]/td[6]`).textContent();
                        var availableVol = Math.abs(parseFloat(availableQty));
                        console.log("availeble volume in dialog", availableVol);

                        if (availableVol >= value) {
                            await this.page.locator(`//*[@class="modal-body"]//tbody/tr[${j}]/td[1]`).click();
                            break;

                        } else {
                            await this.page.locator(closeXpath).click();
                            console.log("Available volume is less than required, skipping row.");
                        }


                    }
                }



            }

        } catch {
            console.log("Only Non batch enabled material alone required for this BOM")
        }


    }

    async throwValidationMessage() {
        const alertType = await this.getText(this.alertMessageText);
        console.log("alert Type : ", alertType)

        if (alertType == "ERROR!") {
            const message = "Material not available - Need to increase the stock";
            console.log(message);
            // throw new Error(message);
        } else {
            console.log("Material Consumption was successful")
        }

    }

};