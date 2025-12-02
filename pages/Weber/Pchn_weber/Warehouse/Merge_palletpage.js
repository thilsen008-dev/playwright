import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from './Query_warehousepage';
//const{Querystockdecrease}=require('../../../../../pages/Weber/Pchn_weber/Warehouse/Query_warehousepage');
let query=new Querystockdecrease();
var assert;
let general=new GeneralMethod();
let getvalue;
export class Mergepallet extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

      this.palletlabel=page.locator("//p-autocomplete[@formcontrolname='palletID']");
      this.search=page.locator("//button[normalize-space()='Search']");
      this.childpalletlabel=page.locator("//p-autocomplete[@formcontrolname='MergePallet']");
      this.addoption=page.locator("//span[@translate='WAREHOUSE.CONTROL.ADD']");
      this.saveoption=page.locator("//span[@translate='WAREHOUSE.CONTROL.SAVE']");
      this.mergeqty=page.locator("//input[@id='mergeQuantity']");
      this.selectpalletlebel=page.locator("//li[@role='option']");
      this.clearoption=page.locator("//span[@translate='Clear']");




    }
    //parent pallet details
    async entertheavailablepalletlabel(siteCode){
    let label=await query.availablepalletlabel(siteCode);
    await this.clickElement(this.palletlabel);
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.type(label);
    }
   async entertheblockpalletlabel(siteCode){
    let label=await query.mergetheblockpalletlabel(siteCode);
    await this.clickElement(this.palletlabel);
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.type(label);
    }
    async enterthepalletlabel(){
        let label=await query.enterpalletlable();
        await this.clickElement(this.palletlabel);
        await this.page.waitForTimeout(1000);
        await this.page.keyboard.type(label);
    }
    async clickonsearch(){
        await this.clickElement(this.search);
    }
    async clickonclear(){
        await this.clickElement(this.clearoption);
    }
    

    //child pallet label details
    async enterthechildpallet(status,siteCode){
        if (status=="Available"){
            let label=await query.avtchildpalletlabel(siteCode);
            await this.clickElement(this.childpalletlabel);
            await this.page.keyboard.type(label);
            await this.clickElement(this.selectpalletlebel);
           // await this.sendKeys(this.childpalletlabel,label);
        }
        else if(status=="Blocked"){
            let label=await query.blockchildpalletlabel(siteCode);
            await this.clickElement(this.childpalletlabel);
            await this.page.keyboard.type(label);
            await this.clickElement(this.selectpalletlebel);
           // await this.sendKeys(this.childpalletlabel,label);

        }
    }
    async entertheavtpallettomerge(siteCode){
        let label=await query.blktoavailablemerged(siteCode);
        await this.clickElement(this.childpalletlabel);
        await this.page.keyboard.type(label);
        await this.clickElement(this.selectpalletlebel);

    }
    async enterthedifferentproducttomerge(siteCode){
        let label=await query.differntproducttomerge(siteCode);
        await this.clickElement(this.childpalletlabel);
        await this.page.keyboard.type(label);
        await this.clickElement(this.selectpalletlebel);
    }
    async enterthedifferentbinlocationtomerge(){
        let label=await query.differntbinloctomerge();
        await this.clickElement(this.childpalletlabel);
        await this.page.keyboard.type(label);
        await this.clickElement(this.selectpalletlebel);
        }
    async enterthemergeqty(label){
        await this.page.waitForTimeout(1000);
        await this.clear(this.mergeqty);
        await this.page.keyboard.type(label);
       // await this.sendKeys(this.mergeqty,label);

    }
  
    async clickonAddoption(){
        await this.clickElement(this.addoption);
    }
    async clickonAddoptions(act_alert,alert_type){
        await this.clickElement(this.addoption);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
    async clickonsave(act_alert,alert_type){
        await this.clickElement(this.saveoption);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
    async warningmessage(act_alert,alert_type){
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
   }

}