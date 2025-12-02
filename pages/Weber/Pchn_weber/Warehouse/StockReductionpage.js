import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { test, expect } from '@playwright/test';

let general, assert;
let query = new Querystockdecrease();
general = new GeneralMethod();

export class StockReduction extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        this.general = new GeneralMethod(this.page);
        this.assert = new AssertionUtil(this.page);


        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Page elements
        this.warehouseMainMenu = page.locator("(//span[@class='menu-text'][normalize-space()='Warehouse'])[1]");
        this.stockConsultationMenu = page.locator("//span[@class='menu-text'][normalize-space()='Stock Consultation']");
        this.stockReductionmenu = page.locator("//div[contains(text(),'Stock Reduction (Z02)')]");
        this.palletIdIpsf = page.locator("(//input[@id='autocomplete'])[1]");
        this.palletLabelIpsf = page.locator("(//input[@id='autocomplete'])[2]");
        this.materialDrpDwn = page.locator("//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.firstValueDrpDwn = page.locator("(//div[@class='p-dropdown-items-wrapper']//li[1])[1]")
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");

        this.reasonIpf = page.locator("//input[@id='typeahead-basic']");
        this.submitBtn = page.locator("//button[@class='btn btn-primary font-weight-bold']");
        this.saveBtnInConfirmationDialog = page.locator("//button[@class='btn btn-primary btn-elevate']");
        this.cancekBtnInConfirmatiuon = page.locator("//span[@translate='AUTH.GENERAL.CANCEL']");
        this.successMsgText = page.locator("//div[@class='modal-content']//div[contains(@class, 'modal-body')]//div[2]");
        this.rmDrpDwnValue = page.locator("//span[@class='ng-star-inserted'][normalize-space()='RM000099 - D501']")

        //Table level
        this.firstItemCheckBox = page.locator("(//*[@alignfrozen='left']//div[@class='p-checkbox p-component'])[1]");
        this.reductionQtyIpf = page.locator("(//*[@id='binDescription'])[1]");
        this.actSecondItemCheckBox = page.locator("(//*[@alignfrozen='left']//div[@class='p-checkbox p-component'])[2]");
        this.actSecondItemRedQty = page.locator("(//*[@id='binDescription'])[2]");
        this.secondItemCheckBox = page.locator("(//*[@class='p-element p-frozen-column']//following::p-checkbox)[2]");
        this.secondItemRedQty = page.locator("(//*[@placeholder='Enter Reduction Qty'])[2]");

        this.firstitemActQty = page.locator("(//tbody/tr[1]/td[5])");
        this.secondItemActQty = page.locator("(//tbody/tr[2]/td[5])");

    }

    async clickonClearBtn() {
        await this.clickElement(this.clearBtn);
    }
    async selectMaterialinDrpDwn() {
        await this.clickElement(this.materialDrpDwn);
        await this.clickElement(this.firstValueDrpDwn);
    }
    async selectRawMaterial() {
        await this.clickElement(this.materialDrpDwn);
        await this.clickElement(this.rmDrpDwnValue);
    }
    async clickonSearchBtn() {
        await this.clickElement(this.searchBtn);
    }
    async selectFItemCheckBox() {
        await this.clickElement(this.firstItemCheckBox);
    }
    async enterRductionQty() {
        await this.sendKeys(this.reductionQtyIpf, "0.1");
    }
    async enterMoreThanOrderQty() {
        await this.sendKeys(this.reductionQtyIpf, "100000");
    }
    async enterZeroRedQty() {
        // await this.sendKeys(this.reductionQtyIpf, "0000 ");
        await this.reductionQtyIpf.type('0');
    }
    async clickOnReason() {
        await this.clickElement(this.reasonIpf)
    }
    async enterReason() {
        await this.sendKeys(this.reasonIpf, "Test");
    }

    async clickonSubmitBtn() {
        await this.clickElement(this.submitBtn);
    }
    async clickOnsaveInconfirmation() {
        await this.clickElement(this.saveBtnInConfirmationDialog);

    }

    async verifyAlertMsg(act_alert, alert_type) {

        await this.general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async selectMultiitems() {
        var firstQty = await this.getText(this.firstitemActQty);
        var secondQty = await this.getText(this.secondItemActQty);
        var Q1 = parseFloat(firstQty.match(/[\d.]+/)[0]);
        var Q2 = parseFloat(secondQty.match(/[\d.]+/)[0]);
        console.log(Q1, Q2);

        if (Q1 && Q2 > 0.1) {

            await this.clickElement(this.firstItemCheckBox);
            await this.sendKeys(this.reductionQtyIpf, "0.1");

            await this.clickElement(this.secondItemCheckBox);
            await this.sendKeys(this.secondItemRedQty, "0.1");

        } else if (Q1 > 0.1) {

            await this.clickElement(this.firstItemCheckBox);
            await this.sendKeys(this.reductionQtyIpf, "0.1");

        }
        else {

            await this.clickElement(this.actSecondItemCheckBox);
            await this.sendKeys(this.actSecondItemRedQty, "0.1");
        }


    }

}