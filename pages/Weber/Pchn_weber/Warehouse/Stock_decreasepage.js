import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
export class Stockdecrease extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

      this.palletid=page.locator("//p-autocomplete[@formcontrolname='palletID']");
      this.search=page.locator("//button[normalize-space()='Search']");
      this.clearoption=page.locator("//button[normalize-space()='Clear']")
      this.checkbox=page.locator("//tbody/tr[1]/td[1]//div/div[2]");
      this.qtyfield=page.locator("//tbody/tr[1]/td[12]//form[@class='ng-pristine ng-touched ng-valid']");
      this.sumbit=page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
      this.yesbutton=page.locator("//span[@translate='AUTH.GENERAL.SAVE']");
      this.palletlabel=page.locator("//p-autocomplete[@formcontrolname='palletLabel']");
      this.materialfield=page.locator("//p-dropdown[@formcontrolname='material']");
      this.selectmaterials=page.locator("//span[@class='ng-star-inserted']");
      this.calendar=page.locator("//button[@id='button-todate']");
      this.todaydate=page.locator("//div[@class='ngb-dp-day ngb-dp-today ng-star-inserted']");
      this.reason=page.locator("//input[@id='typeahead-basic']");



    }
    async enterthepalletid(id){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.palletid);
        console.log("palletid :"+ id)
        //await this.page.keyboard.press('Tab');
       // await this.page.keyboard.press('Tab');

        await this.page.keyboard.type(id);

    }
   async enterthepalletlabel(value){
    await this.clickElement(this.palletlabel);
    console.log("palletlabel :"+ value)
    await this.page.keyboard.type(value);
   }
   async selectthematerial(prod){
    await this.clickElement(this.materialfield)
    await this.page.keyboard.type(prod);
    await this.clickElement(this.selectmaterials)


   }
   async clickonsearch(){
        await this.clickElement(this.search);
        await this.page.waitForTimeout(1000);
    }
    async clickonclearbutton(){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.clearoption)
    }
   async selectthecheckbox(){
    await this.clickElement(this.checkbox);

    }
    async Enterthereduceqty(){
        const value= await this.page.locator("//tbody/tr[1]/td[5]");
        let messgae=await this.getText(value);
         let message1=messgae.split(" ");
         let Qty= message1[0];
         Qty= Qty.trim();
         await this.page.keyboard.press('Tab');
         await this.page.keyboard.type(Qty);
    }
    async selectthepostingdateandreason(){
       // await this.page.waitForTimeout(1000);
         await this.clickElement(this.calendar);
         await this.clickElement(this.todaydate);
         await this.clickElement(this.reason);
         await this.page.keyboard.type("QA check");

    }
    async clickonsubmit(act_alert,alert_type){
        await this.clickElement(this.sumbit);
        await this.clickElement(this.yesbutton);
        await this.page.waitForTimeout(2000);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }

}