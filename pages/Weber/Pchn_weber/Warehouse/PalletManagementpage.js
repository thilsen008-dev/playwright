import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new Querystockdecrease();

export class PalletManagement extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        // error msg
        // this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span"); //Dynamic message
        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //pallet management
        this.addPalletBtn = page.locator("//button[@class='btn btn-primary']");
        this.deleteIconBtn = page.locator("//tbody/tr[1]/td[7]/a[1]/em[1]");
        this.printBtn = page.locator("//tbody/tr[1]/td[8]/a[1]/em[1]");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.plasticPalletBtn = page.locator("//label[normalize-space()='Plastic Pallet']");
        this.woodenPalletBtn = page.locator("//label[normalize-space()='Wooden Pallet']");
        this.saveBtn = page.locator("//div[@class='modal-footer']//button[@type='button']");

    }

    async clickOnAddPallet() {
        await this.clickElement(this.addPalletBtn);
    }
    async selectPlastic() {
        await this.clickElement(this.plasticPalletBtn);
    }
    async selectWooden() {
        await this.clickElement(this.woodenPalletBtn);
    }
    async clickOnDelete() {
        await this.clickElement(this.deleteIconBtn);
    }
    async clickOnSave() {
        await this.clickElement(this.saveBtn);
    }
    async searchPallet(value) {
        await this.sendKeys(this.searchAllRecordsIpf, value)
    }
    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }
    async clickOnPrint() {
        await this.clickElement(this.printBtn);
    }
}