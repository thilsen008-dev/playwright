import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert, Wcode;
let query = new Querystockdecrease();
let newstring;

export class Zonelocation extends GeneralMethod {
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

        //Warehouse
        this.addthezone = page.locator("//span[@translate='WAREHOUSE.LABEL.ADDZONE']");
        this.selecththewarehousecode = page.locator("//p-dropdown[@formcontrolname='warehouseCode']");
        this.zonecode = page.locator("//input[@id='zoneName']");
        this.zonedescription = page.locator("//input[@id='zoneDescription']");
        this.zonetype = page.locator("//p-dropdown[@formcontrolname='zoneType']");
        this.zonecategory = page.locator("//p-dropdown[@formcontrolname='zoneCategory']");
        this.comments = page.locator("//input[@formcontrolname='remarks']");
        this.submit = page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
        this.searchrecords=page.locator("//input[@placeholder='Search all records']");
        this.editoption=page.locator('//tbody/tr[1]/td[14]/button[1]/em[1]')

    }
    async clickonaddoption() {
        await this.clickElement(this.addthezone);
    }
    async selectthewarehouse(warehousecode) {
        await this.clickElement(this.selecththewarehousecode);
        await this.page.locator("//ul[@class='p-dropdown-items ng-star-inserted']")
            .locator("li", {
                hasText: `${warehousecode}`
            }).click();
    }
    async Enterthezonecode(zonecodes) {
        await this.clickElement(this.zonecode);
        var text = zonecodes; //"BB17"or "SYN00099";
        var newdate = new Date();
        var currentdate1 = newdate.getMilliseconds();
        var getPart = text.replace(/[^\d.]/g, ''); // returns 17 OR 00099
        var num = parseInt(getPart); // returns 17 OR 99
        var reg = new RegExp(num.toString()); // create dynamic regexp
        newstring = text.replace(reg, currentdate1.toString()); // returns SYN000100
        console.log(newstring);
        await this.sendKeys(this.zonecode, newstring);

    }
    async Enterthezonedescription() {
        await this.sendKeys(this.zonedescription, "QAS");
    }
    async Selectthezonetype() {
        await this.clickElement(this.zonetype);
        const selectzonetype = await this.page.locator("(//li[@role='option'])[1]");
        selectzonetype.click();

    }
    async selectthezonecategory() {
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.zonecategory);
        await this.page.waitForTimeout(1000);
        await this.page.locator("(//li[@role='option'])[1]").click();
        // const selectzonecategory = await this.page.locator("(//li[@role='option'])[1]");
        // selectzonecategory.click();
    }
    async Enterthecomments() {
        await this.sendKeys(this.comments, "QA");
    }
   async Entertheexistingname(exitingzonecode){
     await this.sendKeys(this.searchrecords, newstring);
    }
    async clickonedit(){
     await this.clickElement(this.editoption);
    }
    async Clickonsaveoption(act_alert,alert_type) { 
        await this.page.waitForTimeout(3000);
        await this.clickElement(this.submit);
        let expMessage1 = await this.getText(this.alertMessageText);
        expMessage1 = expMessage1.trim();
        const value = expMessage1;
        const getmsg = value.split('-');
        let zonevalue = getmsg[0];
        const binname = getmsg[1];
        console.log(zonevalue);
        console.log(binname);
        console.log('The exp message is -' + binname + '. and act message -' + act_alert + '.');
        await this.toBeEqual(binname, act_alert);
        await this.clickElement(this.alertMessageclose);
    }


}