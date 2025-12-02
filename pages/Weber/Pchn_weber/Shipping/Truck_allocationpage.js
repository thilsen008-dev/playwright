import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var general, assert;
let getvalue;
export class Truckallocation extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
        //Locators for Tollerproduction @wtper
       this.selectthecheckboxfortruck=page.locator("//tbody/tr[1]/td[1]/label[1]/span[2]");
       this.searchfield=page.locator("//app-truckselection//input[contains(@placeholder,'Search')]");
       this.selectthecheckboxfororders1=page.locator("(//div[@class='p-checkbox-box'])[1]");
       this.selectthecheckboxfororders2=page.locator("(//div[@class='p-checkbox-box'])[2]");
       this.unselecttheorders1=page.locator("(//checkicon[@class='p-element p-icon-wrapper'])[1]");
       this.gridmsg=page.locator("(//tbody/tr[1]/td[2])[1]");
       this.processbutton=page.locator("//button[@type='submit']");
       //error msg
       this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
       this.errorMessageText=page.locator("//h5[@class='text-danger']//following::p");
       this.alertMessageclose = page.locator("//div[@type='button']");

       this.totalqty1=page.locator("(//table[@class='p-datatable-table p-datatable-scrollable-table p-datatable-resizable-table']//following::tbody[1]/tr[1]/td[6])[2]");
       this.totalqty2=page.locator("(//table[@class='p-datatable-table p-datatable-scrollable-table p-datatable-resizable-table']//following::tbody[1]/tr[2]/td[6])[2]");
       this.selectqty=page.locator("//span[normalize-space()='Total Qty']//following::strong[1]");
        
    }
    async selectthetruckallocation(){
        // let value=await this.getText(this.gridmsg);
        // await this.sendKeys(this.searchfield,value);
        // console.log(value);
        await this.clickElement(this.selectthecheckboxfortruck);
        await this.page.waitForTimeout(1000);
    }
    async selecttheorders(){
        await this.clickElement(this.selectthecheckboxfororders1);
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.selectthecheckboxfororders2);
    }
    async clickonprocess(act_alert){
        await this.clickElement(this.processbutton)
        let expMessage=await this.getText(this.alertMessageText);
        expMessage=expMessage.trim();
        console.log('The exp message is -'+expMessage+'. and act message -'+act_alert+'.');
        await this.toBeEqual(expMessage, act_alert);
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.alertMessageclose);
    }
     async verifiytruckquantity(){
      // assert to actual oreder qty and selected order qty
     let orderqty1=await this.getText(this.totalqty1);
     let orderqty2=await this.getText(this.totalqty2);
      let val1=parseFloat(orderqty1.replace(/,/g, ''));
      let val2=parseInt(orderqty2.replace(/,/g, ''));
      let total=val1 + val2;
      let act_qty= total +" KG"
     //var act_qty=Number(orderqty1)+Number(orderqty2);
     console.log(act_qty);
     await this.page.waitForTimeout(1000);
     let expqty=await this.getText(this.selectqty);
     console.log(expqty);
     if (act_qty==expqty){
        console.log("value is equal");
     }else{
        console.log("value is not eqaul");
     } 
    }
    async unselecttheorder(act_alert){
        await this.clickElement(this.unselecttheorders1);//unselectchekbox
        await this.clickElement(this.alertMessageclose);
        await this.clickElement(this.unselecttheorders1);
        let expMessage2=await this.getText(this.alertMessageText);
        expMessage2=expMessage2.trim();
        console.log('The exp message is -'+expMessage2+'. and act message -'+act_alert+'.');
        await this.toBeEqual(expMessage2, act_alert);
        await this.clickElement(this.alertMessageclose);

    }
    async withoutselecttoclickonprocess(act_alert){
       await this.clickElement(this.processbutton)
        let expMessage=await this.getText(this.errorMessageText);
        expMessage=expMessage.trim();
        console.log('The exp message is -'+expMessage+'. and act message -'+act_alert+'.');
        await this.toBeEqual(expMessage, act_alert);
        await this.clickElement(this.alertMessageclose);
    }

}