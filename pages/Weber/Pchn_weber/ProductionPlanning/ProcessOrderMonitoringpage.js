/**@author: Senthil**/

import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { QueryProductionModule } from '../ProductionPlanning/Query_Productionpage';

var general, assert;
let query = new QueryProductionModule();

export class ProcessOrderMonitoring extends GeneralMethod {
    constructor(page) {
        super();

        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        //Process Order Monitoring elements
        this.searchBtn = page.locator("//button[@type='submit']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");
        this.moreBtn = page.locator("//a[@type='button']");
        this.orderTypeDrpDwn = page.locator("//p-dropdown[@placeholder='Select Ordertype']//div[@class='p-dropdown p-component']");
        this.workCentreDrpDwn = page.locator("//p-dropdown[@placeholder='Select Work Center']//div[@class='p-dropdown p-component']");
        this.planOrderDrpDwn = page.locator("//p-dropdown[@placeholder='Select Plan Order']//div[@class='p-dropdown p-component']");
        this.statusDrpDwn = page.locator("//p-dropdown[@placeholder='Select Order Status']//div[@class='p-dropdown p-component']");
        this.fromDatePkr = page.locator("//input[@id='fromdate']");
        this.toDatePkr = page.locator("//input[@id='toDate']");
        this.searechAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.materialRequestBtn = page.locator("//button[span[text()='Material Request'] and @type='button' and contains(@class, 'btn-primary')]");
        this.declareProductionBtn = page.locator("//button[@title='Declare Production']");
        this.batchIpf = page.locator("//input[@id='BatchNo']");
        this.sequenceIpf = page.locator("//input[@id='Sequence']");
        this.productionQtyIpf = page.locator("//input[@id='qyantity']");
        this.palletIdIpf = page.locator("//input[@id='input']");
        this.commentsIpf = page.locator("//input[@id='Comments']");
        this.submitBtn = page.locator("//button[normalize-space()='Submit']");
        this.firstCheckBox = page.locator("(//div[@role='checkbox'])");
        this.openQtyIpf = page.locator("(//input[@id='binDescription'])[1]");
        this.saveBtn = page.locator("//button[@class='btn btn-success']");
        this.addMaterialBtn = page.locator("//button[@class='btn btn-primary']");
        //Add material
        this.materialDrpDwn = page.locator("//p-dropdown[@placeholder='Select material']//div[@class='p-dropdown p-component']");
        this.firstValueinDrpDwn = page.locator("(//li[@role='option'])[1]");
        this.stagingBinDrpDwn = page.locator("//p-dropdown[@placeholder='Select Stage Bin']//div[@class='p-dropdown p-component']");
        this.quantityIpf = page.locator("//*[@formcontrolname='quantity']");
        this.uomDrpDwn = page.locator("//p-dropdown[@placeholder='Select UOM']//div[@class='p-dropdown p-component']");
        this.remarksIpf = page.locator("//*[@formcontrolname='remarks']");
        this.drpdwnIpf = page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
        this.addBtn = page.locator("//div[@class='modal-footer']//button[@type='button']");
        this.backBtn = page.locator("//*[@title='Back']");

        // error msg
        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        //this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");


    }

    async clickOnSearch() {
        await this.clickElement(this.searchBtn);
    }
    async clickOnClear() {
        await this.clickElement(this.clearBtn);
    }
    async clickOnBack() {
        await this.clickElement(this.backBtn);
    }
    async selectOpenOrder() {
        let Openorder = await query.getRecentOpenOrder();
        console.log("Open Order :", Openorder);
        await this.sendKeys(this.searechAllRecordsIpf, Openorder);
    }
    async selectMaterialRequestOrder() {
        let openQtyOrder = await query.getOrderForMR();
        console.log("Order for Material Request:", openQtyOrder);
        await this.sendKeys(this.searechAllRecordsIpf, openQtyOrder);
    }
    async chooseMultipleOrder() {
        let secondOrder = await query.getSecondOrderForMR();
        console.log("Second Order for Material Request:", secondOrder);
        await this.sendKeys(this.searechAllRecordsIpf, secondOrder);
    }
    async selectZeroOpenQtyOrder() {
        let zeroOpenQtyOrder = await query.getZeroOpenQtyOrder();
        console.log("Open Qty Order for Material Request:", zeroOpenQtyOrder);
        await this.sendKeys(this.searechAllRecordsIpf, zeroOpenQtyOrder);
    }
    async clickOnDeclarePrdBtn() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.declareProductionBtn);
    }
    async enterBacth(value) {
        await this.sendKeys(this.batchIpf, value);
    }
    async enterSequence(value) {
        await this.sendKeys(this.sequenceIpf, value);
    }
    async enterProductionQty(value) {
        await this.sendKeys(this.productionQtyIpf, value);
    }
    async enterpalletId(value) {
        await this.sendKeys(this.palletIdIpf, value);
    }
    async enterComments(value) {
        await this.sendKeys(this.commentsIpf, value);
    }
    async clickOnSubmit() {
        await this.clickElement(this.submitBtn);
    }
    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async chooseMROrder() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.firstCheckBox);
    }
    async enterMaterilRequestQty(value) {
        await this.sendKeys(this.openQtyIpf, value);
    }
    async clickOnMaterialRequest() {
        await this.clickElement(this.materialRequestBtn);
    }
    async clickOnSave() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.saveBtn);
    }
    async clickOnAddMaterial() {
        await this.clickElement(this.addMaterialBtn);
        await this.page.waitForTimeout(1000);
    }
    //Add additional material

    async selectDieselMaterial(value) {
        await this.clickElement(this.materialDrpDwn);
        await this.sendKeys(this.drpdwnIpf, value);
        await this.clickElement(this.firstValueinDrpDwn);
    }
    async selectStagingBin() {
        await this.clickElement(this.stagingBinDrpDwn);
        await this.page.waitForTimeout(500);
        await this.clickElement(this.firstValueinDrpDwn);
    }
    async selectUom() {
        await this.clickElement(this.uomDrpDwn);
        await this.page.waitForTimeout(500);
        await this.clickElement(this.firstValueinDrpDwn);
    }
    async entermaterialQty(value) {
        await this.sendKeys(this.quantityIpf, value);
    }
    async enterRemarks(value) {
        await this.sendKeys(this.remarksIpf, value);
    }

    async clickOnAdd() {
        await this.clickElement(this.addBtn);
    }

};