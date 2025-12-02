import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
var general, assert,gridvalue;

export class Qualityindicator extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
        //Locators for Tollerproduction @wtper
        this.addindicator=page.locator("//span[@translate='WAREHOUSE.LABEL.ADDNEWINDICATOR']");
        this.Indicatorname=page.locator("(//input[@id='quantityIndicator'])[1]");
        this.unitsname=page.locator("(//input[@id='quantityIndicator'])[2]");
        this.indicatortype=page.locator('//span[@class="p-dropdown-label p-inputtext p-placeholder ng-star-inserted"]');
        this.selecttheindicatortype=page.locator('//li[@aria-label="Raw material"]');
        this.addindicatorbuttons=page.locator('//button[@type="button"]//span[contains(text(),"Add Indicator")]');
        this.updateindicatoricon=page.locator("//span[normalize-space()='Update Indicator']");
        this.Editicon=page.locator("(//button[@title='Edit Indicator'])[1]");
        this.deleteicon=page.locator("(//a[@title='Delete Indicator'])[1]");
        this.deleteoption=page.locator("//button[normalize-space()='Delete']")
        this.grdvalue=page.locator("//tbody//tr[1]/td[2]")
// error 
        this.confirmalert=page.locator("//div[@class='modal-body']")
        this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span").or(page.locator("//h5[@class='text-danger ng-star-inserted']//following::p"));
       this.errorMessageText=page.locator("//h5[@class='text-danger']//following::p");
       this.alertMessageclose = page.locator("//div[@type='button']");

        this.deliverydetails=page.locator('//span[@translate="WAREHOUSE.LABEL.DELIVERYDETAILS"]');
        this.viewpalletdetails=page.locator('(//div[@class="accordion-header"]//following::div)[6]//button');
        this.deletethepallet=page.locator('//tbody/tr[1]/td[9]');
        this.unpickthepallet=page.locator('//span[@translate="AUTH.GENERAL.UNPICK"]');
    }
   async Addthenewindicator(){
    await this.clickElement(this.addindicator);
   }
   async EntertheQulityindicatorname(){
    //await this.waitForPageToLoad(page);
    let value="Testing by QAS";
    await this.sendKeys(this.Indicatorname,value);
    
   }
   async Entertheunits(){
    let units="KGM";
    await this.sendKeys(this.unitsname,units);
   }
   async Selecttheindicatortype(){
    await this.clickElement(this.indicatortype);
    await this.clickElement(this.selecttheindicatortype)
   }
    async clickonaddindicatorbutton(name,message){

       switch (name) {
        case 'Add':
        await this.clickElement(this.addindicatorbuttons);
        let expMessage=await this.getText(this.alertMessageText);
        expMessage=expMessage.trim();
        console.log('The exp message is -'+expMessage+'. and act message -'+message+'.');
        await this.toBeEqual(expMessage, message);
        await this.clickElement(this.alertMessageclose);//alert msg close
        break;

        case 'update':
        await this.clickElement(this.updateindicatoricon);
        let expMessage1=await this.getText(this.alertMessageText);
        expMessage1=expMessage1.trim();
        console.log('The exp message is -'+expMessage1+'. and act message -'+message+'.');
        await this.clickElement(this.alertMessageclose);//alert msg close
        break;
        default:
            break;
       }
    
   }
   async clickoneditoption(){
    await this.clickElement(this.Editicon);
   }
   async edittheunitname(){
    await this.page.waitForTimeout(1000);
    let unit="kg/m";
    await this.clear(this.unitsname);
    await this.sendKeys(this.unitsname,unit);

    }
    async clickondeleteicon(message){
    await this.clickElement(this.deleteicon);
    await this.clickElement(this.deleteoption);
    let expMessage1=await this.getText(this.alertMessageText);
    expMessage1=expMessage1.trim();
    console.log('The exp message is -'+expMessage1+'. and act message -'+message+'.');
    await this.clickElement(this.alertMessageclose);//alert msg close
    }
   async getvaluegrid(){

     gridvalue=await this.getText(this.grdvalue);
     console.log("grid details"+gridvalue);
    // return gridvalue;

   }
   async Addtheexistingindicator(){
    await this.sendKeys(this.Indicatorname,"Specific Gravity");
    console.log("value is" +gridvalue)
   }


}