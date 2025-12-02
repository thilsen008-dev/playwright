import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { expect } from '@playwright/test';
let query = new Querystockdecrease();
var assert;
let general = new GeneralMethod();
let getvalue;

export class ReceptionMonitoring extends GeneralMethod {

    constructor(page) {

        super();

        this.page = page;

        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span"); //Dynamic message
        //this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Reception MOnitoring elements
        this.clearBtn = page.locator("//button[@id='clear']");
        this.searchBtn = page.locator("//button[@id='submit-btn']");
        this.moreinfoBtn = page.locator("//button[@id='collapse']");
        this.validfromdateipf = page.locator("//button[@id='button-fromdate']");
        this.validtodateipf = page.locator("//button[@id='button-toDate']");
        this.ponumberipf = page.locator("//input[@id='Ponumber']");
        this.orderTypeDrpDwn = page.locator("//p-dropdown[@id='ordertype']//div[@class='p-dropdown p-component']");
        this.orderStatusDrpDwn = page.locator("//p-dropdown[@id='orderstatus']//div[@class='p-dropdown p-component']");
        this.inprogressorderstatus = page.locator("//li[@aria-label='Inprogress']");
        this.supplierDrpDwn = page.locator("//p-dropdown[@id='supplier']//div[@class='p-dropdown p-component']");
        this.inboundDoIpf = page.locator("//p-dropdown[@id='supplier']//div[@class='p-dropdown p-component']");
        this.materialOrderTypeDrpDwnValue = page.locator("//li[@aria-label='ZMSM-Material Order']");
        this.stockTransferOrderTypeDrpDwn = page.locator("//li[@aria-label='ZMSO-Stock Transfer Order']");

        //Locators -Receiving order details table
        this.firstActionBtn = page.locator("//tbody/tr[1]/td[9]/a[1]");

        //Receiving order line item details
        this.proceedInwardBtn = page.locator("//span[@translate='Proceed Inward']");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");

        //Create reception pallet section
        this.gTrackIpf = page.locator("//*[@role='tabpanel']//*[@formcontrolname='gtrackno']");
        this.supplierRefNo = page.locator("//*[@role='tabpanel']//*[@formcontrolname='suppref']");

        this.gTrackDrpDwnField = page.locator("//p-dropdown[@id='gtrackno']//div[@class='p-dropdown p-component']");
        this.gTrackNoFirstValue = page.locator("(//div[@class='p-dropdown-items-wrapper']//li)[1]")
        this.supplierRefDatefield = page.locator("//button[@id='button-fromdate']");
        this.supplierdatevalue = page.locator("//div[contains(@class, 'ngb-dp-day') and contains(@class, 'ngb-dp-today')]");
        //this.supplierdatevalue = page.locator("//div[@class='btn-light ng-star-inserted'][normalize-space()='1']");
        this.selectlineitemDrpDwn = page.locator("//*[text()='Select Line item']");
        this.firstvalueinLineitemDrpDwn = page.locator("(//li[@role='option'])[1]");
        this.totalQtyIpf = page.locator("//input[@id='totalqty']");
        this.labelQtyIpf = page.locator("//input[@id='labelqty']");
        this.batchNoIpf = page.locator("//input[@id='batchno']");
        this.selectBinDrpDwn = page.locator("//p-dropdown[@placeholder='Select Bin']//div[@class='p-dropdown p-component']");
        this.firstbinvalue = page.locator("(//*[@role='listbox']//li)[1]")
        this.productiondatefield = page.locator("//button[@id='button-todate']");
        this.todayincalander = page.locator("//div[contains(@class, 'ngb-dp-day') and contains(@class, 'ngb-dp-today')]");
        this.submitBtn = page.locator("//button[normalize-space()='Submit']");

        //Error message - Fill this required
        this.successMsgText = page.locator("//div[@class='modal-content']//div[contains(@class, 'modal-body')]//div[2]");
        //OrderQtytext
        this.orderQtyText = page.locator("(//tbody/tr[2]/td[1]/following::td)[1]");

        //Morethan order qty error message
        //this.morethanOrderQtyErrMsg = page.locator("//*[@class='d-flex']/div[2]");
        this.morethanOrderQtyErrMsg = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");

        //Remove line item
        this.removelineitemicon = page.locator("(//a[@title='Delete'])[1]");



    }

    async clickOnClearBtn() {
        await this.clickElement(this.clearBtn);
    }

    async clickOnMoreInfoBtn() {
        await this.clickElement(this.moreinfoBtn);
    }
    async searchActiveOrder() {
        let order = await query.getActiveOrder();
        await this.sendKeys(this.searchAllRecordsIpf, order);
    }
    async selectinprogresspo() {
        await this.clickElement(this.orderStatusDrpDwn);
        await this.clickElement(this.inprogressorderstatus);
    }
    async clickOnSearechBtn() {
        await this.clickElement(this.searchBtn);

    }
    async selectactionbtn() {
        await this.clickElement(this.firstActionBtn);
    }
    async selectMaterialOrderTypeDrpDwn() {
        await this.clickElement(this.orderTypeDrpDwn);
        await this.clickElement(this.materialOrderTypeDrpDwnValue);
    }
    async selectStockTransferOrderTypeDrpDwn() {
        await this.clickElement(this.orderTypeDrpDwn);
        await this.clickElement(this.stockTransferOrderTypeDrpDwn);
    }

    async selectproceedinward() {
        await this.clickElement(this.proceedInwardBtn);
    }

    async fillDetailstoCreateReceptionpallet() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        console.log(timeString);
        await this.sendKeys(this.gTrackIpf, "1");
        // await this.clickElement(this.gTrackDrpDwnField);
        // await this.clickElement(this.gTrackNoFirstValue);
        await this.sendKeys(this.supplierRefNo, timeString);
        await this.clickElement(this.supplierRefDatefield);

        await this.clickElement(this.supplierdatevalue);
    }

    async selectGtrackfield() {
        //If input field
        await this.sendKeys(this.gTrackIpf, "1");
        //Dropdown field
        // await this.clickElement(this.gTrackDrpDwnField);
        // await this.clickElement(this.gTrackNoFirstValue);
    }

    async selectSupplierRefDate() {
        await this.clickElement(this.supplierRefDatefield);
        await this.clickElement(this.supplierdatevalue);
    }

    async selectlineitemtoimward() {

        await this.clickElement(this.selectlineitemDrpDwn);
        await this.page.waitForTimeout(500);
        await this.clickElement(this.firstvalueinLineitemDrpDwn);
    }


    async enterReceivedQtyDetails() {
        await this.sendKeys(this.totalQtyIpf, "1");
        await this.sendKeys(this.labelQtyIpf, "1");
        await this.sendKeys(this.batchNoIpf, "1");
        await this.clickElement(this.selectBinDrpDwn);

        await this.clickElement(this.firstbinvalue);
        // await this.scrolltoElement(this.productiondatefield);
        // await this.clickElement(this.productiondatefield);
        // await this.elementToVisible(this.todayincalander);
        // await this.clickElement(this.todayincalander);
    }

    async entertotalinwardQty() {
        let inwardQty = '1'
        await this.sendKeys(this.totalQtyIpf, inwardQty);

    }
    async enterLabelQty() {
        var labelQty = '1'
        await this.sendKeys(this.labelQtyIpf, labelQty);
    }
    async enterbatchNo() {
        var batchno = "1"
        await this.sendKeys(this.batchNoIpf, batchno);
    }
    async selectbin() {
        await this.clickElement(this.selectBinDrpDwn);
        await this.clickElement(this.firstbinvalue);
    }
    async selectProductionDate() {
        await this.scrolltoElement(this.productiondatefield);
        await this.clickElement(this.productiondatefield);
        await this.elementToVisible(this.todayincalander);
        await this.clickElement(this.todayincalander);
    }

    async selectsubmittoinward() {
        await this.clickElement(this.submitBtn);
    }

    async verifyAlertMsg(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
        console.log("check close option")
    }


    async verifyalertmsg(alertmsg) {
        let errorMessage = await this.getText(this.errorMessageText);
        errorMessage = errorMessage.trim();
        console.log('The exp message is -' + errorMessage + '. and act message -' + alertmsg + '.');
        await this.toBeEqual(errorMessage, alertmsg);
        await this.clickElement(this.alertMessageclose);
    }

    async entermorethanorderQty() {

        await this.elementToVisible(this.orderQtyText);
        var OrderQtyText = await this.getText(this.orderQtyText);
        console.log('Original orderQtyText:', OrderQtyText);
        let parts = OrderQtyText.split(' ');
        var number = parseInt(parts[0]);
        var increasedOrderQty = number + 1;
        increasedOrderQty = increasedOrderQty.toString()
        console.log(increasedOrderQty);
        await this.sendKeys(this.totalQtyIpf, increasedOrderQty);
        await this.page.waitForTimeout(1000);
    }


    async assertverifymorethanOrderQtyalert(alertmsg) {

        let errorMessage = await this.getText(this.morethanOrderQtyErrMsg);
        console.log(this.morethanOrderQtyErrMsg);
        expect(errorMessage).toContain(alertmsg);
        await this.clickElement(this.alertMessageclose);
    }

    async removelineitem() {
        await this.clickElement(this.removelineitemicon);
        await this.page.waitForTimeout(1000);
    }




}

