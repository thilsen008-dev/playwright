import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new Querystockdecrease();

export class ReworkConfirmation extends GeneralMethod {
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

        //Rework confirmation 
        this.palletLabelIpf = page.locator('//*[@formcontrolname="palletLabel"]//*[@role="searchbox"]');
        this.palletIdIpf = page.locator('//*[@formcontrolname="palletInfo"]//*[@role="searchbox"]');
        this.materialDrpDwn = page.locator('//span[text()="Select Product"]');
        this.searchBtn = page.locator('//button[normalize-space()="Search"]');
        this.clearBtn = page.locator('//button[span[text()="Clear"]]');

        this.firstActionBtn = page.locator('//tbody/tr[1]/td[11]/a[1]/em[1]');
        this.accountingCostCentreDrpDwn = page.locator('//span[normalize-space()="Select Cost Centre"]');
        this.firstValueAccDrpDwn = page.locator("(//*[@role='option'])[1]");
        this.prdoductDrpDwn = page.locator("//div[@class='p-multiselect-label p-placeholder']");
        this.firstCheckBoxinProductDrpDwn = page.locator("(//li//div[@class='p-checkbox-box'])[1]");
        this.secondCheckBoxInProductionDrpDwn = page.locator("(//li//div[@class='p-checkbox-box'])[2]")
        this.productClosePopUp = page.locator("//button[@class='p-ripple p-element p-multiselect-close p-link p-button-icon-only ng-star-inserted']");
        this.consumptionCostCentreDrpDwn = page.locator("//p-dropdown[@id='conscostcentre']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.firstValueconsumptionccDrpDwn = page.locator("(//*[@role='option'])[1]");
        this.firstLabelCheckBox = page.locator("//tbody/tr[1]/td[1]/p-tablecheckbox[1]/div[1]/div[2]");
        this.secondLabelCheckBox = page.locator("//tbody/tr[2]/td[1]/p-tablecheckbox[1]/div[1]/div[2]");
        this.firstReductionQtyIpf = page.locator("(//*[@placeholder='Enter Reduction Qty'])[1]");
        this.secondReductionQtyIpf = page.locator("(//*[@placeholder='Enter Reduction Qty'])[2]");
        this.reasonCodeDrpDwn = page.locator("//span[normalize-space()='Select Reason Code']");
        this.firstReasonValue = page.locator("(//*[@role='option'])[1]");
        this.remarksIpf = page.locator("//input[@id='remarks']");
        this.submitBtn = page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
        this.outputQty = page.locator("//input[@id='ReworkQuantity']");
        //this.dynamicLabelCheckBox=page.locator("//tbody/tr[{i}]/td[1]/p-tablecheckbox[1]/div[1]/div[2]");
    }

    async clickOnSearch() {
        await this.clickElement(this.searchBtn);
    }
    async clickOnClear() {
        await this.clickElement(this.clearBtn);
    }
    async clickonActionBtn() {
        await this.clickElement(this.firstActionBtn);
    }
    async selectAccountingCostCentre() {
        await this.clickElement(this.accountingCostCentreDrpDwn);
        await this.clickElement(this.firstValueAccDrpDwn);
    }
    async selectPrdoduct() {
        await this.clickElement(this.prdoductDrpDwn);
        await this.clickElement(this.firstCheckBoxinProductDrpDwn);
        await this.clickElement(this.productClosePopUp);
    }
    async selectMultipleProduct() {
        await this.clickElement(this.prdoductDrpDwn);
        await this.clickElement(this.firstCheckBoxinProductDrpDwn);
        await this.clickElement(this.secondCheckBoxInProductionDrpDwn)
        await this.clickElement(this.productClosePopUp);
    }
    async selectConsumptionCostCentre() {
        await this.clickElement(this.consumptionCostCentreDrpDwn);
        await this.clickElement(this.firstValueconsumptionccDrpDwn);
    }
    async selectPackingMaterail() {
        await this.clickElement(this.firstLabelCheckBox);
    }
    async enterReductionQty(value) {
        await this.sendKeys(this.firstReductionQtyIpf, value);
    }
    async selectReasonCode() {
        await this.clickElement(this.reasonCodeDrpDwn);
        await this.clickElement(this.firstReasonValue);
    }
    async enterRemarks(value) {
        await this.sendKeys(this.remarksIpf, value);
    }

    async clickOnSubmit() {
        await this.clickElement(this.submitBtn);
    }
    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }
    async enterOutputQty(value) {
        await this.sendKeys(this.outputQty, value);
    }
    async enterQtyOnMultipleMaterial(value){
        await this.clickElement(this.firstLabelCheckBox);
        await this.sendKeys(this.firstReductionQtyIpf,value);
        await this.clickElement(this.secondLabelCheckBox);
        await this.sendKeys(this.secondReductionQtyIpf,value);
    }
    // async enterQtyOnMultipleMaterial(value) {
    //     // Select all body rows
    //     const bodyRows = await this.page.$$('tbody tr');
    //     const rowCount = bodyRows.length;
    //     console.log('Number of body rows:', rowCount);

    //     if (rowCount > 1 && rowCount <= 3) {
    //         for (let i = 1; i <= rowCount; i++) {
    //             const checkboxSelector = `tbody tr:nth-of-type(${i}) td:first-child p-tablecheckbox div div:nth-child(2)`;
    //             const reductionQtySelector = `(//*[@placeholder='Enter Reduction Qty'])[${i}]`;

    //             await this.page.click(checkboxSelector);
    //             await this.page.fill(reductionQtySelector, value);
    //         }

    //     } else {
    //         await this.page.click(this.firstLabelCheckBox);
    //         await this.page.fill(this.firstReductionQtyIpf, value);
    //     }
    //}

}