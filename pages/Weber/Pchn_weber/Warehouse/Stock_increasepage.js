import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
export class Stockincrease extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    
      this.materialfield=page.locator("//p-dropdown[@formcontrolname='material']");
      this.materialfield1=page.locator("//p-celleditor[@class='p-element']//p-dropdown[@class='p-element p-inputwrapper p-inputwrapper-filled ng-untouched ng-pristine ng-valid ng-star-inserted']");
      this.materialsearch=page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
      this.materialselect=page.locator("(//span[@class='ng-star-inserted'])[1]");
      this.quantityfield=page.locator("//input[@id='BatchNo']");
      this.uomfield=page.locator("//p-dropdown[@formcontrolname='uom']");
      this.selectvalue=page.locator("(//p-dropdownitem[@class='p-element ng-star-inserted'])[1]");
      this.Batchfield=page.locator("//p-dropdown[@formcontrolname='batch']");
      this.lineBatchfield=page.locator("//p-dropdown[@optionvalue='batchno']");
      this.binfield=page.locator("//p-dropdown[@formcontrolname='bin']");
      this.statusfield=page.locator("//p-dropdown[@formcontrolname='status']");
      this.addbutton=page.locator("//button[normalize-space()='Add']");
      this.sumbitbutton=page.locator("//button[normalize-space()='Submit']");
      this.actionbutton=page.locator("//em[@class='ki ki-bold-more-hor fa-lg']");
      this.actionbutton1=page.locator("(//em[@class='ki ki-bold-more-hor fa-lg'])[2]");
      this.copyoption=page.locator("//a[normalize-space()='Copy']");
      this.Editopton=page.locator("//a[normalize-space()='Edit']");
      this.lineitemqty=page.locator("//tbody/tr[2]/td[6]");
      this.confirmoption=page.locator("//span[@class='p-button-icon pi pi-check']");

      //error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

    }
    //--Wper plant method start
    async Selectthepalletid(value){
        await this.clickElement(this.palletidfield);
        await this.sendKeys(this.palletidsearch,value);
        await this.clickElement(this.palletidselect);
    }
    //--wper plant method end
    async selectthematerial(value){
    await this.clickElement(this.materialfield);
    await this.sendKeys(this.materialsearch,value);
    await this.clickElement(this.materialselect);
    }
    async EnterqtyandUOM(){
        let qty="10";
       await this.sendKeys(this.quantityfield,qty);
       await this.clickElement(this.uomfield);
       await this.clickElement(this.selectvalue);
    }
    async selectthebatch(){
    await this.clickElement(this.Batchfield);
    await this.clickElement(this.selectvalue);
    }
    async selectthebin(){
    await this.clickElement(this.binfield);
    await this.clickElement(this.selectvalue);
    }
    async selectthestatus(){
        await this.clickElement(this.statusfield);
        await this.clickElement(this.selectvalue);
    }
    async clickonaddbutton()
    {
        await this.clickElement(this.addbutton);
    
    }
    async clickonaddoption(act_alert,alert_type){
        await this.clickElement(this.addbutton);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
    async clickonsumbit(act_alert,alert_type){

    await this.clickElement(this.sumbitbutton);
    await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    // let expMessage=await this.getText(this.alertMessageText);
    // expMessage=expMessage.trim();
    // console.log('The exp message is -'+expMessage+'. and act message -'+act_alert+'.');
    // await this.toBeEqual(expMessage, act_alert);
    // await this.page.waitForTimeout(1000);
    // await this.clickElement(this.alertMessageclose);

 }
 //secenario -2
 async clickoncopyoption(){
  await this.clickElement(this.actionbutton);//click on action button
  await this.clickElement(this.copyoption);
 }
 async clickoneditoption(){
    await this.clickElement(this.actionbutton1);
    await this.page.locator("(//a[normalize-space()='Edit'])[2]").click();//click on 2-lineitem
    //await this.clickElement(this.Editopton);  
 }
 async selectthelineitemmaterial(value){
    await this.clickElement(this.materialfield1);
    await this.sendKeys(this.materialsearch,value);
    await this.clickElement(this.materialselect);
 }
async Enterqty(){
    let val="10";
    await this.page.keyboard.press('Tab');
    await this.page.keyboard.type(val,{delay:100});
    //await this.page.locator("//tbody/tr[2]/td[6]").sendKeys(val);
   // await this.sendKeys(this.lineitemqty,val);
    console.log("value is printed")

}
async lineitemsbatchno(){
    await this.clickElement(this.lineBatchfield);
    await this.clickElement(this.selectvalue);
}
async clickonconfirmation(){
    await this.clickElement(this.confirmoption);
}
async clickondeleteoption(){
    await this.clickElement(this.actionbutton);
    await this.page.locator("//a[normalize-space()='Delete']").click();//click on delete option
}


}