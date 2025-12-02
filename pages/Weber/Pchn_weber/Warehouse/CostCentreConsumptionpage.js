import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';

var assert;
let general = new GeneralMethod();
let getvalue;

export class CostCentreConsumption extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);


        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");
        //Page elements
        this.selectwarehouse = page.locator("(//span[@class='menu-text'][normalize-space()='Warehouse'])[1]");
        this.stockMovement = page.locator("//span[normalize-space()='Stock Movement']");
        this.costCenterConsumptionMenu = page.locator("//div[contains(text(),'Cost Centre Consumption')]");
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");
        this.palletIdIpf = page.locator("//*[@class='p-float-label']//*[@formcontrolname='palletID']//input");
        this.palletLabelIpf = page.locator("//*[@class='p-float-label']//*[@formcontrolname='palletLabel']//input");
        this.materialDrpDwn = page.locator("//p-dropdown[@placeholder='Select Product']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.accountingCostCenterDrpDwn = page.locator("//p-dropdown[@placeholder='Select Cost Centre']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.firstvalueinAcCostCtreDrpDwn = page.locator("(//*[@role='listbox']//li)[1]");
        this.glAccountDrpDwn = page.locator("//p-dropdown[@placeholder='Select GL Account']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.firstvalueGlAccountDrpDwn = page.locator("(//*[@role='listbox']//li)[1]");
        this.enterReasonIpf = page.locator("//input[@id='typeahead-basic']");
        this.submitBtn = page.locator("//button[@class='btn btn-primary font-weight-bold']");
        this.firstItemCheckBox = page.locator("//tbody/tr[1]/td[1]/p-checkbox[1]/div[1]");
        this.firstItemReductionQty = page.locator("(//*[@id='binDescription'])[1]");
        this.confirmationSaveBtn = page.locator("//button[@class='btn btn-primary btn-elevate']");
        this.confirmationCancelBtn = page.locator("//span[@translate='AUTH.GENERAL.CANCEL']");
        this.successMsgText = page.locator("//div[@class='modal-content']//div[contains(@class, 'modal-body')]//div[2]");
        this.ActualQty = page.locator("(//tbody/tr[1]/td[5]//div)[2]");
    }

    async navigateToCostCenterConsumption() {
        await this.clickElement(this.selectwarehouse);
        await this.clickElement(this.stockMovement);
        await this.clickElement(this.costCenterConsumptionMenu);

    }

    async clickonWarehouseModule(){
        await this.clickElement(this.selectwarehouse);
    }

    async clickOnSearchBtn() {
        await this.clickElement(this.searchBtn);
    }

    async clickOnClearBtn() {
        await this.clickElement(this.clearBtn);
    }
    async selectFirstCheckBox() {
        await this.clickElement(this.firstItemCheckBox);
    }
    async enterReductionQty() {
        await this.sendKeys(this.firstItemReductionQty, "0.05");
    }
    async selectAccountCostCentreDrpDwn() {
        await this.clickElement(this.accountingCostCenterDrpDwn);
        await this.clickElement(this.firstvalueinAcCostCtreDrpDwn);
    }
    async selectGlAccountDrpDwn() {
        await this.clickElement(this.glAccountDrpDwn);
        await this.clickElement(this.firstvalueGlAccountDrpDwn)
    }
    async enterReasonValue() {
        await this.sendKeys(this.enterReasonIpf, "Test")
    }

    async selectSubmitBtn() {
        await this.clickElement(this.submitBtn);
    }

    async selectSaveInConfirmation() {
        await this.page.waitForTimeout(500);
        await this.clickElement(this.confirmationSaveBtn);
        await this.page.waitForTimeout(500);
    }

    async selectCancelBtnInConfirmation() {
        await this.clickElement(this.confirmationCancelBtn);
    }

    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async verifyRequiredErrMessage(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);

    }

    async selectfirstitemCheckBox() {
        await this.clickElement(this.firstItemCheckBox);
    }

    async enterZeroQty() {
        await this.sendKeys(this.firstItemReductionQty, "0");
    }

    async checkZeroQtyErrMsg(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async enterMorethanActQty() {

        let ActQty = await this.getText(this.ActualQty);
        console.log(ActQty);
        let ActQtyWithoutUOM = ActQty.split(" ");
        let morethanActQty = parseFloat(ActQtyWithoutUOM[0]) + 1;
        let moreThanActQty = morethanActQty.toString();
        console.log(moreThanActQty);
        await this.sendKeys(this.firstItemReductionQty, moreThanActQty);
    }

    async checkMorathanQtyErrMsg(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async checkErrMsgwithoutReducQty(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

}