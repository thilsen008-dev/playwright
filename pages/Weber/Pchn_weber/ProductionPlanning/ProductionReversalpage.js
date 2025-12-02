/**@author: Senthil**/

import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { QueryProductionModule } from '../ProductionPlanning/Query_Productionpage';

var general, assert;
let query = new QueryProductionModule();

export class ProductionReversal extends GeneralMethod {
    constructor(page) {
        super();

        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        //Production Reversal
        this.orderNumberDrpDwn = page.locator("//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//a[@type='button']");
        this.reversalBtn = page.locator("//button[@title='Reversal']");
        this.DrpDwnSearchIpf = page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
        this.firstValue = page.locator("(//li[@role='option'])[1]");
        this.reasonDrpDwn = page.locator("//p-dropdown[@placeholder='Select reason']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.confirmationNoBtn = page.locator("//button[@class='btn btn-secondary']");
        this.confirmationYesBtn = page.locator("//button[@class='btn btn-success']");



        // error msg
        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        //this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");


    }

    async clickOnClear() {
        await this.clickElement(this.clearBtn);
    }
    async clickOnSearch() {
        await this.clickElement(this.searchBtn);
    }
    async selectReversalOrder() {
        let reversalOrder = await query.getReversalOrder();
        await this.clickElement(this.orderNumberDrpDwn);
        await this.sendKeys(this.DrpDwnSearchIpf, reversalOrder);
        await this.clickElement(this.firstValue);
    }
    async selectReversedOrder() {
        let reversedOrder = await query.getReversedOrder();
        await this.clickElement(this.orderNumberDrpDwn);
        await this.sendKeys(this.DrpDwnSearchIpf, reversedOrder);
        await this.clickElement(this.firstValue);
    }

    async checkreverseBtn() {
        await this.toBeDisabled(this.reversalBtn);
    }
    async clickReversalBtn() {
        await this.clickElement(this.reversalBtn);
    }

    async selectReason() {
        await this.clickElement(this.reasonDrpDwn);
        await this.clickElement(this.firstValue);
    }
    async clickOnNo() {
        await this.clickElement(this.confirmationNoBtn);
    }
    async clickOnYes() {
        await this.clickElement(this.confirmationYesBtn);
    }
    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

};