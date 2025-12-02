import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert, Wcode;
let query = new Querystockdecrease();

export class Warehouse extends GeneralMethod {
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

        //Warehouse
        this.addWarehouseBtn = page.locator("//span[@translate='Add Warehouse']");
        this.warehouseCodeIpf = page.locator("//input[@formcontrolname='warecode']");
        this.warehouseNameIpf = page.locator("//input[@formcontrolname='warename']");
        this.warehouseDescIpf = page.locator("//input[@formcontrolname='waredesc']");
        this.inactiveStatusRBtn = page.locator("//input[@id='inactivestatus']");
        this.activeStatusRBtn = page.locator("//input[@id='activestatus']");
        this.submitBtn = page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
        this.searchAllRecords = page.locator("//input[@placeholder='Search all Records']");
        this.deleteBtn = page.locator("(//a[@title='Delete zone']/em)[1]");
        this.editBtn = page.locator("(//a[@title='Edit zone']/em)[1]");
        this.cancelBtnConfDlg = page.locator("//button[@class='btn btn-secondary']");
        this.deleteBtnConfDlg = page.locator("//button[@class='btn btn-danger']");
    }

    async clickOnAddWarehouse() {
        await this.clickElement(this.addWarehouseBtn);
    }
    async enterWarehouseCode() {
        Wcode = Math.floor(Math.random() * 900000000) + 100000000;
        console.log(Wcode);
        await this.sendKeys(this.warehouseCodeIpf, String(Wcode));

    }
    async enterWarehouseName(value) {
        await this.sendKeys(this.warehouseNameIpf, value);
    }
    async enterWarehousedesc(value) {
        await this.sendKeys(this.warehouseDescIpf, value);
    }
    async clickOnSubmit() {
        await this.clickElement(this.submitBtn);
    }
    async searhWarehouse() {
        await this.sendKeys(this.searchAllRecords, String(Wcode));
    }
    async editWarehouse() {
        await this.clickElement(this.editBtn);
    }
    async deleteWarehouse() {
        await this.clickElement(this.deleteBtn);
    }
    async selectActiveStatus() {
        await this.clickElement(this.activeStatusRBtn);
    }
    async selectInActiveStatus() {
        await this.clickElement(this.inactiveStatusRBtn);
    }

    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async confirmtocancel() {
        await this.clickElement(this.cancelBtnConfDlg);
    }
    async confirmtoDeleteWarehouse() {
        await this.clickElement(this.deleteBtnConfDlg);
    }

    async enterExistingwarehouseCode() {
        let warehouseCode = await query.getExistingWarehouse();
        await this.sendKeys(this.warehouseCodeIpf, warehouseCode);
    }

}