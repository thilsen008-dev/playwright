import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
var assert;
let general = new GeneralMethod();
let getvalue;
export class StockTransfer extends GeneralMethod {

    constructor(page) {

        super();

        this.page = page;

        // error msg
        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        this.selectwarehouse = page.locator("(//span[@class='menu-text'][normalize-space()='Warehouse'])[1]");
        this.stockMovement = page.locator("//span[normalize-space()='Stock Movement']");
        this.stockTransfermenu = page.locator('//div[contains(text(),"Stock Transfer")]');
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");
        this.submitBtn = page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
        this.palletidIpf = page.locator("//input[@id='autocomplete']");
        this.firstitemactionBtn = page.locator("(//button[@title='Stock Transfer'])[1]");
        this.toLocationDrpDwn = page.locator("//p-dropdown[@placeholder='Select Bin']");
        this.firtiteminToLocationDrpDwn = page.locator("(//ul[@role='listbox']//li)[1]");
        //StockTransfer dialog 
        this.stockTransferDlgtranferQtyIpf = page.locator("//input[@formcontrolname='transferqty']");
        this.stockTransferDlgpalletidDrpDwn = page.locator("//p-dropdown[@placeholder='Select To Pallet ID']");
        this.transferpalletidDrpDwnFirstValue = page.locator("//p-dropdownitem[1]");
        this.stockTransferDlgRemarksIpf = page.locator("//div[@class='form-floating mt-8 col-md-6']//input[@id='input']");
        this.stockTransferReasonDrpDwn = page.locator("//p-dropdown[@placeholder='Select reason']");
        this.transferReasonDrpDwnFirstValue = page.locator("//p-dropdownitem[1]");
        this.stockTransferDlgSubmitBtn = page.locator("//button[contains(text(),'Submit')]");
        this.stockTransferDlgCancelBtn = page.locator("//button[normalize-space()='Cancel']");

    }


    async clickOnSearch() {
        await this.clickElement(this.searchBtn);
    }
    async clickonClear() {
        await this.clickElement(this.clearBtn);
    }
    async giveinputtoPalletid(siteCode) {
        if (siteCode == 'PCHN') {
            await this.sendKeys(this.palletidIpf, "PCHNP0009");
        }
        else if (siteCode == 'WPER') {
            await this.sendKeys(this.palletidIpf, "WPERPALLETFG");
        }
    }
    async clickonfirstpalletaction() {
        await this.clickElement(this.firstitemactionBtn);
    }
    async entertransferQty(Qty) {
        await this.sendKeys(this.stockTransferDlgtranferQtyIpf, Qty);
    }
    async clickonStcTrndialogSubmit() {
        await this.clickElement(this.stockTransferDlgSubmitBtn);
    }
    async selecttoLocationDrpDwn() {
        await this.clickElement(this.toLocationDrpDwn);
        await this.clickElement(this.firtiteminToLocationDrpDwn);
    }
    async clickonSubmitBtn() {
        await this.clickElement(this.submitBtn);
    }
    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);

    }
    async selectToPalletId() {
        await this.clickElement(this.stockTransferDlgpalletidDrpDwn);
        await this.clickElement(this.transferpalletidDrpDwnFirstValue);
    }
    async enterRemarks() {
        await this.sendKeys(this.stockTransferDlgRemarksIpf, "Test123!!");

    }
    async selectReasonDrpDwn() {
        await this.clickElement(this.stockTransferReasonDrpDwn);
        await this.clickElement(this.transferReasonDrpDwnFirstValue);
    }

    async verifyErrMsg(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);

    }

}

