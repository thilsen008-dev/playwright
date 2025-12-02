import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

let newstring;
var general, assert;
let query = new Querystockdecrease();

export class Area extends GeneralMethod {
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

        //Area
        this.addAreaBtn = page.locator("//a[@type='button']");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all records']");
        this.warehouseDrpDwn = page.locator("//p-dropdown[@placeholder='Select Warehouse Code']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.zoneDrpDwn = page.locator("//p-dropdown[@placeholder='Select Zone Code']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.areaCodeIpf = page.locator("//input[@id='areacode']");
        this.areaDescIpf = page.locator("//input[@id='areaDescription']");
        this.areaCategoryDrpDwn = page.locator("//p-dropdown[@placeholder='Select Area Category']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.materialHandlingDrpDwn = page.locator("//p-dropdown[@placeholder='Select Material Handling']//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.productCategoryDrpDwn = page.locator("//div[@class='p-multiselect p-component']");
        this.firstValueInProductCategory = page.locator("(//li//div[@class='p-checkbox-box'])[1]");
        this.inactiveStatusBtn = page.locator("//input[@id='inactivestatus']");
        this.submitBtn = page.locator("//button[normalize-space()='Submit']");
        this.activeStatusBtn = page.locator("//input[@id='activestatus']");
        this.firstValueInDrpDwn = page.locator("(//li[@role='option'])[1]");
        this.editBtn = page.locator("//tbody/tr[1]/td[15]/a[1]/em[1]");



    }

    async clickOnAddArea() {
        await this.clickElement(this.addAreaBtn);
    }
    async selectWarehouse() {
        await this.clickElement(this.warehouseDrpDwn);
        await this.clickElement(this.firstValueInDrpDwn);
    }
    async selectZone() {
        await this.clickElement(this.zoneDrpDwn);
        await this.clickElement(this.firstValueInDrpDwn);
    }
    async enterAreaCode(Areacodes) {
        var text = Areacodes; //"BB17"or "SYN00099";
        var newdate = new Date();
        var currentdate = newdate.getMilliseconds();
        var getPart = text.replace(/[^\d.]/g, ''); // returns 17 OR 00099
        var num = parseInt(getPart); // returns 17 OR 99
        //  var newVal = num + 1; // returns 100
        var reg = new RegExp(num.toString()); // create dynamic regexp
        newstring = text.replace(reg, currentdate.toString()); // returns SYN000100
        console.log(newstring);
        // const formattedNumber = String(Math.floor(Math.random() * 30)).padStart(3, '0'); // 3-digit format 
        // const randomCode = `A${formattedNumber}`;
        // newstring = randomCode;
        // console.log("Areaconde name as:"+ newstring);
        await this.sendKeys(this.areaCodeIpf, newstring);

    }
    async enterAreaDesc(value) {
        await this.sendKeys(this.areaDescIpf, value);
    }
    async selectAreaCategory() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.areaCategoryDrpDwn);
        await this.clickElement(this.firstValueInDrpDwn);
    }
    async selectMatarialHandling() {
        await this.clickElement(this.materialHandlingDrpDwn);
        await this.clickElement(this.firstValueInDrpDwn);
    }
    async selectProductCategory() {
        await this.clickElement(this.productCategoryDrpDwn);
        await this.clickElement(this.firstValueInProductCategory);
    }

    async selectInactiveStatus() {
        await this.clickElement(this.inactiveStatusBtn);
    }
    async clickOnSubmit(act_alert, alert_type) {
        await this.clickElement(this.submitBtn);
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async verifyAlertMsg(act_alert, alert_type) {
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }
    async searchWarehouse(value) {
        console.log("area:" + newstring)
        await this.sendKeys(this.searchAllRecordsIpf, value);
    }
    async editWarehouse() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.editBtn);
    }
    async selectActiveStatus() {
        await this.clickElement(this.activeStatusBtn);
    }

}