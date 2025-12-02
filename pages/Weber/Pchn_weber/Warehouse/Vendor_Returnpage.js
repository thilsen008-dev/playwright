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
export class Vendorreturn extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

      this.clearmenu=page.locator("//span[@translate='Clear']");
      this.searchmenu=page.locator("//button[normalize-space()='Search']");
      this.ponofield=page.locator("//input[@id='Ponumber']");
      this.actionmenu=page.locator("(//em[@class='fa-regular fa-eye fa-lg text-primary'])[1]");
      this.checkboxfield=page.locator("//p-tablecheckbox[@class='p-element']");
      this.pickpalletbutton=page.locator("(//span[@translate='WAREHOUSE.LABEL.PICKINGPALLET'])[1]");
      this.selectthepalletlabel=page.locator("(//input[@type='checkbox'])[1]");
      this.serachrecord=page.locator("//input[@placeholder='Search all Records']")
      this.returnqtyfield=page.locator("//form[@class='ng-pristine ng-valid ng-touched']//input");
      this.reasonfield=page.locator("//p-dropdown[@id='reasoncode']");
      this.remarkfield=page.locator("//input[@id='remarks']");
      this.sumbitfield=page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");


    }

    async clickonclearoption(){
       await this.clickElement(this.clearmenu);
      //page request
      await this.page.on('request',req=>console.log(`>>:`+req.url()));

      
    } 
     async clickonsearchoption(){
        await this.clickElement(this.searchmenu);

     }
     async EnterthePOnumber(purchaseorder){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.ponofield);
        await this.sendKeys(this.ponofield,purchaseorder);
     }
     async clickonactionbutton(){

        //--network tab based on detils geting to ui--

    //     await this.page.on('response',res=>console.log(`>>:`+res.url()));
    //     const response = await this.page.waitForResponse((response) => 
    //      response.url().includes('https://qas.phoenix.api.saint-gobain.com/weberwarehouse-api/api/VendorReturn/getvendorreturnsearch') && response.status() === 200
    //    );
    //    const specificApiResponseData = await response.json();
    //    console.log('Captured API Response:', specificApiResponseData);
 
 
        await this. clickElement(this.actionmenu);

     }
     async selectthecheckbix(){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.checkboxfield);

     }
     async clickonpickpallet(act_alert, alert_type){
        switch (alert_type) {
            case alert_type="warning":
                await this.clickElement(this.pickpalletbutton);
                await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
                await this.page.locator("//button[@class='accordion-button ng-star-inserted collapsed']").click();
                break;
        
            default:
                await this.clickElement(this.pickpalletbutton);
                break;
        }
      //  await this.clickElement(this.pickpalletbutton);
     }
     async Selecthepalletlabel(){
        await this.clickElement(this.selectthepalletlabel);

     }
     async Enterthereturnqty(value){
        switch (value) {
            case value="10000":
                await this.page.waitForTimeout(1000);
                await this.page.keyboard.press('Tab');
                await this.page.locator("(//input[@id='rowData_transid0'])[1]").clear();
                await this.page.keyboard.type(value);
                await this.clickElement(this.serachrecord);
                break;
            case value="0":
                await this.page.waitForTimeout(1000);
                await this.page.keyboard.press('Tab');
                await this.page.locator("(//input[@id='rowData_transid0'])[1]").clear();
                await this.page.keyboard.type(value);
                await this.clickElement(this.serachrecord);
                break;
            default:
                var qty="1";
                await this.page.waitForTimeout(1000);
                await this.page.keyboard.press('Tab');
                //await this.clickElement(this.serachrecord); //normal click function
                await this.page.locator("//form[@class='ng-pristine ng-valid ng-touched']//input[@placeholder='Enter Reduction Qty']").clear();
                await this.page.keyboard.type(qty);
                break;
        }
        // var qty="1";
        // await this.page.waitForTimeout(1000);
        // await this.page.keyboard.press('Tab');
        // //await this.clickElement(this.serachrecord); //normal click function
        // await this.page.locator("//form[@class='ng-pristine ng-valid ng-touched']//input[@placeholder='Enter Reduction Qty']").clear();
        // await this.page.keyboard.type(qty);

     }
    async alertMessage(act_alert,alert_type){
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
     async Selectthereason(){
       var reasoncode="Duplicate GRN"
        await this.clickElement(this.reasonfield);
        await this.page.locator("//li[@aria-label='"+reasoncode+"']").click();

     }
    async Entertheremarks(){
        await this.sendKeys(this.remarkfield)
    }
    async Clickonsubmit(act_alert, alert_type){
        switch (alert_type) {
            case alert_type="successful":
                await this.clickElement(this.sumbitfield);
                await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
                break;
            case alert_type="warning":
                await this.clickElement(this.sumbitfield);
                await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
                break;
        }
        // await this.clickElement(this.sumbitfield);
        // await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

    }




}