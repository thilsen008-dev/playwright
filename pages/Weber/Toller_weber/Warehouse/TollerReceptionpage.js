import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { QueryWarehouseModule } from '../Warehouse/Query_Warehousepage';
const { expect } = require('@playwright/test');
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new QueryWarehouseModule();

export class TollerReception extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//span[@translate='Clear']");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.deliveryOrderIpf = page.locator("//input[@id='deliveryno']");
        this.actionToInwardBtn = page.locator("(//a[@title='View'])[1]");
        this.inwardBtn = page.locator("//button[normalize-space()='Inward']");
        //PM Reception
        this.pmReceptionBtn = page.locator("//span[@translate='PM Reception']");
        this.truckNoIpf = page.locator("//input[@id='truckno']");
        this.supplierNameIpf = page.locator("//input[@id='suppname']");
        this.poNumberIpf = page.locator("//input[@id='Ponumber']");
        this.invoiceNoIpf = page.locator("//input[@id='invoiceno']");
        this.invoiceDatepicketBtn = page.locator("//button[@id='button-todate']");
        this.firstdaydate = page.locator("//div[@class='btn-light ng-star-inserted'][normalize-space()='1']");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.selectProductDrpDwn = page.locator("(//div[@class='p-dropdown p-component'])[1]");
        this.firstPmMaterial = page.locator("(//p-dropdownitem[@class='p-element ng-star-inserted']/li)[1]");
        this.secondPmMaterial = page.locator("(//p-dropdownitem[@class='p-element ng-star-inserted']/li)[2]");
        this.firstBatchIpf = page.locator("(//input[@id='batchno'])[1]");
        this.secondBatchIpf = page.locator("(//input[@id='batchno'])[2]");
        this.firstQtyIpf = page.locator("//tbody/tr[2]/td[3]/div[1]/div[1]/div[1]/input[1]");
        this.secondQtyIpf = page.locator("//tbody/tr[3]/td[3]/div[1]/div[1]/div[1]/input[1]");
        this.productionDateFirPM = page.locator("(//*[@role='table']//*[@id='button-todate'])[1]");
        this.productionDateSecPM = page.locator("(//*[@role='table']//*[@id='button-todate'])[2]");
        this.firstDayDatePicker = page.locator("(//div[normalize-space()='1'])[1]");
        this.printLabelTogBtn = page.locator("//span[@class='slider round']");
        this.submitBtn = page.locator("//button[normalize-space()='Submit']");

        // error msg

        // this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

    }
    async searchmaterial(value) {
        await this.sendKeys(this.searchAllRecordsIpf, value);

    }
    async enterIntransitOrder() {
        var Order = await query.getintransitOrder();
        var Order = Order.toString();
        // await this.sendKeys(this.searchAllRecordsIpf, Order);
        await this.sendKeys(this.deliveryOrderIpf, Order);
    }
    async clickOnSearch() {
        await this.clickElement(this.searchBtn);
    }
    async clickOnClear() {
        await this.clickElement(this.clearBtn);
    }
    async clickOnActiontoInward() {
        await this.clickElement(this.actionToInwardBtn);
    }
    async clickOnInwardBtn() {
        await this.clickElement(this.inwardBtn);
    }
    async clickonPMReception() {
        await this.clickElement(this.pmReceptionBtn);
    }
    async enterTruckNo(value) {
        await this.sendKeys(this.truckNoIpf, value);

    }
    async enterSupplierName(value) {
        await this.sendKeys(this.supplierNameIpf, value);

    }
    async enterPoNumber(value) {
        await this.sendKeys(this.poNumberIpf, value);

    }
    async enterInvoiceNumber(value) {
        await this.sendKeys(this.invoiceNoIpf, value);
    }
    async selectInvoiceDate() {
        await this.clickElement(this.invoiceDatepicketBtn);
        await this.clickElement(this.firstDayDatePicker);
    }
    async selectFirstProduct() {
        await this.clickElement(this.selectProductDrpDwn);
        await this.clickElement(this.firstPmMaterial)
    }
    async selectSecondProduct() {
        await this.clickElement(this.selectProductDrpDwn);
        await this.clickElement(this.secondPmMaterial);
    }
    async enterbatchforFirstPM(value) {
        await this.sendKeys(this.firstBatchIpf, value);
    }
    async enterbatchforSecPM(value) {
        await this.sendKeys(this.secondBatchIpf, value);
    }
    async enterQtyforFirPm(value) {
        await this.sendKeys(this.firstQtyIpf, value)
    }
    async enterQtyforSecPm(value) {
        await this.sendKeys(this.secondQtyIpf, value)
    }
    async selectFirPmPrdDate() {
        await this.clickElement(this.productionDateFirPM);
        await this.clickElement(this.firstDayDatePicker);
    }
    async selectSecPmPrdDate() {
        await this.clickElement(this.productionDateSecPM);
        await this.clickElement(this.firstDayDatePicker);
    }
    async clickOnTogglebtn() {
        await this.clickElement(this.printLabelTogBtn);
    }
    async clickOnSubmit() {
        await this.clickElement(this.submitBtn);
    }
    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }
    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

}