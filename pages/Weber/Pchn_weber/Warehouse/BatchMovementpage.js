import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';

var assert;
let general = new GeneralMethod();
let getvalue;

export class BatchMovement extends GeneralMethod {

    constructor(page) {

        super();

        this.page = page;

        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Batch movement screen
        this.selectwarehouse = page.locator("(//span[@class='menu-text'][normalize-space()='Warehouse'])[1]");
        this.stockMovement = page.locator("//span[normalize-space()='Stock Movement']");
        this.batchMovementMenu = page.locator("//div[contains(text(),'Batch Movement')]");
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");
        this.productDrpDwn = page.locator("//div[@class='p-dropdown p-component']");
        this.searchFieldinProductDrpDwn = page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
        this.clickonFirstproductinDrpDwn = page.locator("(//*[@class='p-dropdown-items-wrapper']//ul//li)[1]");
        this.FirstItemCheckBox = page.locator("//tbody/tr[1]/td[1]/p-checkbox[1]/div[1]/div[2]");
        this.firstinputTrnQty = page.locator("//tbody/tr[1]/td[11]//input");
        this.submitBtn = page.locator("//button[@class='btn btn-primary font-weight-bold']");
        this.reasonDrpDwn = page.locator("//p-dropdown[@placeholder='Select reason']");
        this.firstValueReasonDrpDwn = page.locator("(//p-dropdown[@placeholder='Select reason']//li)[1]");
        this.batchDrpDwn = page.locator("//p-dropdown[@placeholder='Select Batch']");
        this.firstValueInBatchDrpDwn = page.locator('(//div[@class="p-dropdown-items-wrapper"]//ul//li)[2]');
        this.alertSaveBtn = page.locator("//button[@class='btn btn-primary btn-elevate']");
        this.alertCancelBtn = page.locator("//span[@translate='AUTH.GENERAL.CANCEL']");

    }

    async navigatetoBatchMovement() {
        await this.clickElement(this.selectwarehouse);
        await this.clickElement(this.stockMovement);
        await this.clickElement(this.batchMovementMenu);
    }

    async clickonClear() {
        await this.locator(this.clearBtn);
    }

    async clickonSearch() {
        await this.clickElement(this.searchBtn);
    }

    async searchProduct(siteCode) {
        
        if (siteCode == 'PCHN') {

            await this.clickElement(this.productDrpDwn);

            await this.sendKeys(this.searchFieldinProductDrpDwn, "TG03002240705");
        }
        else if (siteCode == 'WPER') {

            await this.clickElement(this.productDrpDwn);

            await this.sendKeys(this.searchFieldinProductDrpDwn, "TA05008440102");
        }

    }

    async selectFirstValueInDrpList() {
        await this.clickElement(this.clickonFirstproductinDrpDwn);
    }
    async selectfirstitemCheckBox() {
        await this.clickElement(this.FirstItemCheckBox);
    }
    async enterTrnQty() {
        await this.sendKeys(this.firstinputTrnQty, "0.1");
    }
    async enterSubmitBtn() {
        await this.clickElement(this.submitBtn);
    }

    async enterReason() {
        await this.clickElement(this.reasonDrpDwn);
        await this.clickElement(this.firstValueReasonDrpDwn);
    }

    async selectToBatch() {
        await this.clickElement(this.batchDrpDwn);
        await this.clickElement(this.firstValueInBatchDrpDwn);
    }

    async selectAlertSaveBtn() {
        await this.clickElement(this.alertSaveBtn);
    }

    async verifySuccessMsg(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);

    }
}

