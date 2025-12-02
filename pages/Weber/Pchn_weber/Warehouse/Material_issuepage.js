import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { expect } from 'playwright/test';
const{Querystockdecrease}=require('../../../../pages/Weber/Pchn_weber/Warehouse/Query_warehousepage');
let query=new Querystockdecrease;
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let message;
export class Materialissue extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

      this.Request=page.locator("//p-dropdown[@formcontrolname='reqid']");
      this.status=page.locator("//span[normalize-space()='Select Status']");
      this.searchoption=page.locator("//button[normalize-space()='Search']");
      this.issueoption=page.locator("(//a[@type='submit'][normalize-space()='Issue'])[1]");
      this.inwardoption1=page.locator("(//button[@title='Issue Material'])[1]");
      this.inwardoption2=page.locator("(//button[@title='Issue Material'])[2]");
      this.searchfield=page.locator("//input[@placeholder='Search all Records']");
      this.picketqtyfield=page.locator("//div[@class='ng-star-inserted']/div/div/input[@id='binDescription']");
      this.pickpalletoption=page.locator("//button[normalize-space()='Pick Pallet']");
      this.view=page.locator("//a[@title='View Material']");
      this.unpick=page.locator("(//button[@title='Unpick Pallet'])[1]");
    }
    async selectthestatus(Materialstatus){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.status);
        await this.page.locator("//li[@aria-label='"+Materialstatus+"']").click();
    }
    async selecttherequestid(){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.Request);
        let requestid='1053';
        await this.page.locator("//li[@aria-label='"+requestid+"']").click();
        
    }
    async clickonsearch(){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.searchoption);
       // await this.page.locator("//li[@aria-label='"+Materialstatus+"']").click();
    }
    async Clickonissueoption(){
        await this.clickElement(this.issueoption);
    }
     async Clickoninwardoption(){
        await this.clickElement(this.inwardoption1); 
            // const locator=await this.page.locator("(//button[@title='Issue Material'])[1]");
            // expect(locator).toBeVisible();
            // if(await locator.toBeVisible()){
            //     await this.clickElement(this.inwardoption1);   
            // }
            // else{
            //     await this.clickElement(this.inwardoption2); 
            // }  

    }
    async  Enterthepallet(){
        const getmaterial=await this.page.locator("//div[@class='card card-custom gutter-b'][1]//following::div[@class='row new-header-bottom']/div[2]//strong");
        message=await this.getText(getmaterial);
        message = message.split("-");
        let value = message[0];
       // console.log("splitedvalue:" + value);
        message = value.trim();
        console.log("Material code is"+message+"");
        let palletlabel=await query.pickthepalletmi(message);;
        //enter the palletlabel in searchfield
        await this.clickElement(this.searchfield);
        await this.page.keyboard.type(palletlabel);

      }
   async Enterthepickingqty(){
    try{
        console.log("Material code is"+message+"");
        let pickedqty=await query.pickqtymi(message);
        console.log("picked qty :"+pickedqty+"");
        await this.clickElement(this.picketqtyfield);
        await this.page.keyboard.type(pickedqty);
    }catch{
         await this.clickElement(this.alertMessageclose);
    }

    }
   async Enterthemorethenpickedgqty(value){
     await this.clickElement(this.picketqtyfield);
     await this.page.keyboard.type(value);
    }
   async Clickonpickpalletbutton(act_alert,alert_type){
       
       await this.page.locator("//html/body").click();
       let textcontent= await this.getText("//h5[@class='text-danger ng-star-inserted']//following::p");
       const expectedText="PickedQty should be less than Palletqty.";
      if (textcontent==expectedText){
        await this.clickElement(this.alertMessageclose);
        await this.page.locator("//button[@title='Back']").click();
        console.error(
            `Test failed: Expected "${expectedText}" but found "${textcontent}"`);
      }else{
        await this.clickElement(this.pickpalletoption);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
       
      }
    }
    async clickonpickpalletoption(act_alert,alert_type){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.pickpalletoption);
        await this.page.waitForTimeout(1000);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }

async Clickonviewoption(){
    await this.clickElement(this.view);
}
async Cliconunpickoption(act_alert,alert_type){
      await this.clickElement(this.unpick);
    await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
}



}