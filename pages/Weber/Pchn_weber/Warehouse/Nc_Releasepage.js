import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
export class Ncrelease extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

       
      this.productcode=page.locator('//p-dropdown[@formcontrolname="product"]');
      this.selectcode=page.locator('//p-dropdownitem[@class="p-element ng-star-inserted"]');
      this.search=page.locator("//button[normalize-space()='Search']");
      this.actionoption=page.locator("(//a[@title='Edit'])[1]");
      this.calendar=page.locator("//button[@id='button-fromdate']");
      this.selectthedate=page.locator("(//div[@class='ngb-dp-day ng-star-inserted'])[1]");
      this.bin=page.locator("//p-dropdown[@formcontrolname='bin']");
      this.binselect=page.locator("//p-dropdownitem[1]");
      this.save=page.locator("//button[contains(text(),'Submit')]");
      this.sumbit=page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
      this.cancel=page.locator("//button[contains(text(),'Cancel')]");
      this.batch=page.locator("//input[@id='autocomplete']");
    }

   async selecttheproduct(prod_code){
         await this.clickElement(this.productcode);
         await this.page.keyboard.type(prod_code);
         await this.clickElement(this.selectcode);
    }
     async enterbatch(value){
          await this.clickElement(this.batch);
          await this.sendKeys(this.batch,value);
          console.log("enter the batch sucessfully");
    }
    async clickonsearchbutton(){
        await this.clickElement(this.search);
    }
   async clickonactionoption(){
         await this.clickElement(this.actionoption);
   }
   async selecttheexpirydate(){
        await this.clickElement(this.calendar);
        await this.clickElement(this.selectthedate);

   }
   async Selectbin(){
        await this.clickElement(this.bin);
        await this.clickElement(this.binselect);
   }

 async Clickonsave(act_alert,alert_type){
    await this.clickElement(this.save);
    await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

 }
 async clickoncanceloption(act_alert,alert_type){
    await this.clickElement(this.cancel);
    await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

 }
 async Clickonsumbit(act_alert, alert_type){
    await this.clickElement(this.sumbit);
    await this.page.waitForTimeout(2000);
    await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
 }

}