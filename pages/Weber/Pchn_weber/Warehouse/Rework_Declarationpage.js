import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Query } from 'pg';
import { Querystockdecrease } from './Query_warehousepage';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
let query=new Querystockdecrease();
export class Reworkdeclaration extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");


      this.RWpalletid=page.locator("//p-autocomplete[@formcontrolname='palletInfo']")
      this.RWpalletlabel=page.locator("//p-autocomplete[@formcontrolname='palletLabel']");
      this.RWsearchoption=page.locator("//button[normalize-space()='Search']");
      this.RWsearchrecord=page.locator("//input[@placeholder='Search all Records']");
      this.RWeditoption=page.locator("//tbody/tr[1]/td[12]/a[1]/em[1]");
      this.RWeditoption2=page.locator("//tbody/tr[2]/td[12]/a[1]/em[1]");
      this.reworkvolume=page.locator("//input[@formcontrolname='ReworkQuantity']");
      this.reasondetails=page.locator("//p-dropdown[@id='reasonCode']");
      this.remarks=page.locator("//input[@formcontrolname='Remarks']");
      this.RWsave=page.locator("//button[normalize-space()='Save']");
      this.RWsubmit=page.locator("//button[normalize-space()='Submit']");
      this.RWcancel=page.locator("//button[normalize-space()='Cancel']");


    }
    async Enterthepalletlabel(){
      let blockedpalletlabel="PCHNA003747";
      await this.clickElement(this.RWpalletlabel);
      await this.page.keyboard.type(blockedpalletlabel);
      //await this.sendKeys(this.RWpalletlabel,blockedpalletlabel);

    }
    async Enterthepalletid(){
      await this.page.waitForTimeout(1000);
      let value =await query.palletidRW();
      console.log("label:"+value);
     // let palletid="PCHNPALLETFG";
      await this.clickElement(this.RWpalletid);
      await this.page.keyboard.type(value);
      let grid=await this.page.locator("//th[normalize-space()='Quantity']");
      grid.click();
      grid.click();
    }
   async enterthezeroqtypalletlabel(){

      let value=await query.RWzeroqtypalletlabel();
      await this.clickElement(this.RWpalletlabel);
      await this.page.keyboard.type(value);
    }
    async Entertheavailablepalletlabel(){
      let value=await query.RWpalletlabel();
      await this.clickElement(this.RWpalletlabel);
      await this.page.keyboard.type(value);
    }
    async Clickonsearch(){
      await this.page.waitForTimeout(1000);
      await this.clickElement(this.RWsearchoption);
      
    }

    async Enterthepalletlabelinsearchfield(){
      let value=await query.RWpalletlabel();
      await this.sendKeys(this.RWsearchrecord,value);

    }
    async Clickoneditoption(){
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.RWeditoption);
    }
    async Clickoneditoptions(){
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.RWeditoption2);
    }
    async Enterthreworkvolume(value){
      if(value=='1'){
        await this.sendKeys(this.reworkvolume,value);
      }else if(value=='100000'){
        await this.sendKeys(this.reworkvolume,value);
      }
      else if(value=='0'){
        await this.sendKeys(this.reworkvolume,value);
      }else{
        await this.sendKeys(this.reworkvolume,value);
      }
     
    }
    async selectthereason(reasoncode){
      await this.clickElement(this.reasondetails);
      await this.page.locator("//li[@aria-label='"+reasoncode+"']").click();
    }
    async Entertheremarks(){
      const text="QA testing"
      await this.sendKeys(this.remarks,text);

    }
    async Clickonsave(){
      await this.clickElement(this.RWsave);
    }
    async closethepopup(){
      await this.clickElement(this.RWcancel)
     }
    async Clickonsubmit(act_alert, alert_type){
      await this.clickElement(this.RWsubmit);
      await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
    async alertmessgae(act_alert, alert_type){
      await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }







}