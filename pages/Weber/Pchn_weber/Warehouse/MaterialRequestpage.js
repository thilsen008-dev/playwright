import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';

var general, assert;
let query = new Querystockdecrease();

export class MaterialRequest extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);


        // error msg
        //this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span"); //Dynamic message
        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");
        //material request page elements
        this.validFromDateField = page.locator("//button[@id='button-fromdate']");
        this.validToDateField = page.locator("//button[@id='button-toDate']");
        this.requestIdDrpDwn = page.locator("//p-dropdown[@placeholder='Select Request ID']//div[@class='p-dropdown p-component']");
        this.statusDrpDwn = page.locator("//p-dropdown[@placeholder='Select Status']//div[@class='p-dropdown p-component']");
        this.createdStatusValue = page.locator("(//p-dropdownitem/li[@aria-label='Created'])[1]");
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger' and span[text()='Clear']]");
        this.createRequestBtn = page.locator("//a[@class='btn btn-primary' and span[text()='Create Request']]");
        //Request Details Page
        this.addMaterialBtn = page.locator("//button[@class='btn btn-primary' and span[text()='Add Materials']]");
        this.saveBtn = page.locator("//button[@class='btn btn-success' and span[text()='Save']]");
        this.materialDrpDwn = page.locator("(//*[@placeholder='Select material'])[1]");
        this.materialDrpDwnFirstValue = page.locator("(//ul[@role='listbox']//li)[1]");
        this.materialDrpDwnSecondValue = page.locator("(//ul[@role='listbox']//li)[2]");
        this.stagingBinDrpDwn = page.locator("(//*[@placeholder='Select Stage Bin'])[1]");
        this.stagingBinFirstValue = page.locator("(//ul[@role='listbox']//li)[1]");
        this.stagingBinSecondValue = page.locator("(//ul[@role='listbox']//li)[2]");
        this.quantityField = page.locator("//*[@formcontrolname='quantity']");
        this.uomDrpDwnField = page.locator("(//*[@placeholder='Select UOM'])[1]");
        this.firstValueInUom = page.locator("(//ul[@role='listbox']//li)[1]");
        this.remarksIpfField = page.locator("//*[@formcontrolname='remarks']");
        this.addBtn = page.locator("//div[@class='modal-footer']//button[@type='button']");
        this.saveBtn = page.locator("//button[@class='btn btn-success']");
        this.deleteAddedRequestFirstBtn = page.locator("(//button[@title='Delete Request' and .//em[contains(@class, 'fa-trash')]])[1]");
        this.deleteAddedRequestSecondBtn = page.locator("(//button[@title='Delete Request' and .//em[contains(@class, 'fa-trash')]])[2]");
        this.deleteBtnConfirmDlg = page.locator("//button[@class='btn btn-primary']");
        this.editAddedRequestFirstBtn = page.locator("(//button[@title='Edit Request' and contains(@class, 'btn-icon') and em[contains(@class, 'fa-edit')]])[1]");
        this.editAddedRequestSecondBtn = page.locator("(//button[@title='Edit Request' and contains(@class, 'btn-icon') and em[contains(@class, 'fa-edit')]])[2]");
        this.editDlgUpdateBtn = page.locator("//button[@class='btn btn-primary']");
        this.closeBtnAddMateril = page.locator("//button[@aria-label='Close']");
        //Edit, delete and print
        this.firstEditRequestOption = page.locator("(//a[@href='/phoenixgim/warehouse/stockmovement/editrequest' and @type='submit' and em[@class='fa-solid fa-pencil']])[1]");
        this.firstDeleteRequestOption = page.locator("(//button[@class='btn btn-outline-danger' and em[@class='fa-solid fa-trash']])[1]");
        this.firstPrintRequestOption = page.locator("(//button[@class='btn btn-outline-danger' and em[@class='fa-solid fa-print']])[1]");
        this.submitBtn = page.locator("//button[@type='submit']");
        //delete Request Dialog
        this.reasonDrpDwn = page.locator("//p-dropdown[@placeholder='Select reason']//div[@class='p-dropdown p-component']");
        this.reasonFirstValue = page.locator("(//ul[@role='listbox']//li)[1]");
        this.deleteSaveBtn = page.locator("//button[@class='btn btn-primary']");
    }


    async clickOnCreateRequest() {
        await this.clickElement(this.createRequestBtn);
    }
    async clickOnAddMaterialBtn() {
        await this.clickElement(this.addMaterialBtn);
    }
    async selectFirstMaterial() {
        await this.clickElement(this.materialDrpDwn);
        await this.page.waitForTimeout(500);
        await this.clickElement(this.materialDrpDwnFirstValue);
    }
    async selectSecondMaterial() {
        await this.clickElement(this.materialDrpDwn);
        await this.page.waitForTimeout(500);
        await this.clickElement(this.materialDrpDwnSecondValue);
    }
    async selectFirstStagingBin() {
        await this.clickElement(this.stagingBinDrpDwn);
        await this.clickElement(this.stagingBinFirstValue);
    }
    async selectSecondStagingBin() {
        await this.clickElement(this.stagingBinDrpDwn);
        await this.clickElement(this.stagingBinSecondValue);
    }
    async enterRequestQty(Value) {
        await this.sendKeys(this.quantityField, Value);
    }
    async selectMaterialUom() {
        await this.clickElement(this.uomDrpDwnField);
        await this.clickElement(this.firstValueInUom);
    }

    async enterRemarksValue(Value) {
        await this.sendKeys(this.remarksIpfField, Value);
    }
    async clickOnAddRequestBtn() {
        await this.clickElement(this.addBtn);
    }
    async clickOnSaveBtn() {
        await this.clickElement(this.saveBtn);
    }
    async clickOnEditOption() {
        await this.clickElement(this.firstEditRequestOption);
    }
    async clickOnDeleteOption() {
        await this.clickElement(this.firstDeleteRequestOption);
    }
    async clickOnPrintOption() {
        await this.clickElement(this.firstPrintRequestOption);
    }

    async clickOnUpdateBtn() {
        await this.clickElement(this.editDlgUpdateBtn);
    }
    async clickOnClear() {
        await this.clickElement(this.clearBtn);
    }
    async searchCreatedStatus() {
        await this.clickElement(this.statusDrpDwn);
        await this.clickElement(this.createdStatusValue);
        await this.clickElement(this.searchBtn);
    }
    async editMaterialRequest() {
        await this.clickElement(this.firstEditRequestOption);
    }
    async editfirsMaterial() {
        await this.clickElement(this.editAddedRequestFirstBtn);
    }
    async editSecondMaterail() {
        await this.clickElement(this.editAddedRequestSecondBtn);
    }

    async clickOnSubmitBtn() {
        await this.clickElement(this.submitBtn);
    }
    async deleteAddedMaterial() {
        await this.clickElement(this.deleteAddedRequestFirstBtn);
        await this.clickElement(this.deleteBtnConfirmDlg);
    }
    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async deleteCreatedRequest() {
        await this.clickElement(this.firstDeleteRequestOption);
        await this.clickElement(this.reasonDrpDwn);
        await this.clickElement(this.reasonFirstValue);
        await this.clickElement(this.deleteSaveBtn);
    }

    async closeAddmaterialDlg() {
        await this.clickElement(this.closeBtnAddMateril);
    }

}