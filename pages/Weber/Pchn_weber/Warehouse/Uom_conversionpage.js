import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Console } from 'console';
import { request } from 'https';
var assert;
let general=new GeneralMethod();
  // Variable to store API response data
  let apiResponseData = null;
export class Uomconversion extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");


      this.palletlabel=page.locator("//p-autocomplete[@formcontrolname='palletLabel']");
      this.search=page.locator("//button[normalize-space()='Search']");
      this.uom=page.locator("(//select[@id='reasoncode'])[1]");
      this.reason=page.locator("(//select[@id='reasoncode'])[2]");
      this.submit=page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
      this.save=page.locator("//span[@translate='AUTH.GENERAL.SAVE']");
    }


    async Enterthepalletlabel(){
      const pallet="PCHNA001773";
      await this.clickElement(this.palletlabel);
      await this.page.keyboard.type(pallet);
      //await this.sendKeys(this.palletlabel,pallet)

    }
    async Clickonsearch(){
      await this.clickElement(this.search);
    }
   async selecttheuom(){
      await this.clickElement(this.uom);
      let uomlist=await this.page.locator("(//select[@id='reasoncode'])[1]//option").allTextContents();
      let produom=uomlist[0].trim();
      console.log("uom :"+produom);
      await this.page.selectOption('(//select[@aria-label="Floating label select"])[1]',produom);

   }
    async selectthereason(){
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.reason);
    let reasonlist=await this.page.locator("(//select[@id='reasoncode'])[2]//option").allTextContents();
    let prodreason=reasonlist[0].trim();
    console.log("Reason :"+prodreason);
    await this.page.selectOption('(//select[@aria-label="Floating label select"])[2]',prodreason);
    //await this.page.locator("(//select[@id='reasoncode'])[2]//option[1]").click();

    }
    async clickonsubmit(alrt_message){
      if(alrt_message=="UOM is Mandatory."){
        await this.clickElement(this.submit);
        console.log("Warning alert message displayed");
      }else{
        await this.clickElement(this.submit);
      }
    
}
async clickonsave(act_alert,alert_type){
  await this.clickElement(this.save);
  await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

}


}