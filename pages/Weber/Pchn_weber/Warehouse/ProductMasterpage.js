import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new Querystockdecrease();

export class ProductMaster extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);


        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span"); //Dynamic message
        // this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Product Master 
        this.actionBtn = page.locator("(//a[@title='Edit' and contains(@class, 'btn-icon')])[1]");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.unloadingCode = page.locator("//input[@formcontrolname='unloadingCode']");
        this.testCondition = page.locator("(//*[@class='p-element p-multiselect-label-container']/div)[1]");
        this.FirstTc = page.locator("//p-multiselectitem[1]//li[1]");
        this.DrpDwnClose = page.locator("//button[@class='p-ripple p-element p-multiselect-close p-link p-button-icon-only ng-star-inserted']");
        this.dateBeforeUse = page.locator("(//*[@class='p-element p-multiselect-label-container']/div)[2]");
        this.FirstDatevalue = page.locator("(//p-multiselectitem//li)[1]");
        this.updateBtn = page.locator("//button[@class='btn btn-primary btn-elevate ng-star-inserted']");

    }

    async clickOnAction() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.actionBtn);

    }
    async searchAnyPrdoduct(value) {
        await this.searchAllRecordsIpf.type(value);
        //await this.sendKeys(this.searchAllRecordsIpf, value)
    }
    async onQualityIndicator() {
        let qualityFlag = "//input[@id='flag_quality']";
        let qualityflagToggle = "//div[@class='form-group row']//span[@class='switch switch-icon']//span";
        let isChecked = await this.page.isChecked(qualityFlag);
        if (isChecked) {
            console.log("Quality flg is already checked");
        } else {
            console.log("Enable the quality flag");
            await this.page.click(qualityflagToggle);
        }
    }

    async onUnloadingSlipPrint() {
        let unloadingSlipFlag = "//input[@id='unloadingPrint']";
        let unloadingSlipToggle = "//input[@id='unloadingPrint']/../span";
        let isChecked = await this.page.isChecked(unloadingSlipFlag);
        if (isChecked) {
            console.log("unloadingSlip flg is already checked");
        } else {
            console.log("Enable the unloadingSlip flag");
            await this.page.click(unloadingSlipToggle);
        }
    }

    async enterUnloadingCode(value) {
        await this.sendKeys(this.unloadingCode, value);
    }

    async selectTestCondition() {
        await this.clickElement(this.testCondition);
        await this.clickElement(this.FirstTc);
        // await this.clickElement(this.DrpDwnClose);
    }
    async selectDateBeforeUse() {
        await this.clickElement(this.dateBeforeUse);
        await this.clickElement(this.FirstDatevalue);
        await this.clickElement(this.DrpDwnClose);
    }

    async clickOnUpdate() {
        await this.clickElement(this.updateBtn);
    }

    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async offQualityIndicator() {
        let qualityFlag = "//input[@id='flag_quality']";
        let qualityflagToggle = "//div[@class='form-group row']//span[@class='switch switch-icon']//span";
        let isChecked = await this.page.isChecked(qualityFlag);
        if (isChecked) {
            console.log("Quality flg is already enabled");
            await this.page.click(qualityflagToggle);
        } else {
            console.log("Quality flag already disabled");

        }
    }

    async offUnloadingSlipPrint() {
        let unloadingSlipFlag = "//input[@id='unloadingPrint']";
        let unloadingSlipToggle = "//input[@id='unloadingPrint']/../span";
        let isChecked = await this.page.isChecked(unloadingSlipFlag);
        if (isChecked) {
            console.log("Unloading slip flg is already enabled");
            await this.page.click(unloadingSlipToggle);
        } else {
            console.log("Unloading slip flag already disabled");
        }
    }
}