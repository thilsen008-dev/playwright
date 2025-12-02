import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
export class Scrabbooking extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");

      this.clearoption=page.locator("//span[@translate='Clear']");
      this.palletlabelfield=page.locator("//p-autocomplete[@formcontrolname='palletLabel']");
      this.palletId=page.locator("//p-autocomplete[@formcontrolname='palletID']")
      this.searchoption=page.locator("//button[normalize-space()='Search']");
      this.editoption=page.locator("//tbody/tr[1]/td[14]");
      this.scrabqty=page.locator("//input[@formcontrolname='scrapQuantity']");
      this.reasonfield=page.locator("//span[normalize-space()='Select reason']");
      this.remarksfield=page.locator("//input[@formcontrolname='remarks']");
      this.costcentrefield=page.locator("//p-dropdown[@formcontrolname='costcenter']");
      this.scrabfield=page.locator("//button[normalize-space()='Scrap']");
      this.sumbitoption=page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
      this.saveoption=page.locator("//span[@translate='AUTH.GENERAL.SAVE']");
      this.informationmsg=page.locator("//div[@class='modal-body']");
      this.product=page.locator("//p-dropdown[@placeholder='Select Product']");
      this.productsearch=page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
      

    }
    async clickonclear(){
      await this.clickElement(this.clearoption);

    }
    async Enterthepalletlabel(value){
      //await this.page.waitForTimeout(1000);
      await this.clickElement(this.palletlabelfield);
      await this.page.keyboard.type(value);
    }
   async  Enterthepalletid(value){
    await this.clickElement(this.palletId);
    await this.page.keyboard.type(value);
    }
    async Entertheprodecode(value){
      await this.clickElement(this.product)
      await this.sendKeys(this.productsearch,value);
      await this.page.locator("//p-dropdownitem[@class='p-element ng-star-inserted']//li").click();
    }
    async clickonsearch(){
      await this.clickElement(this.searchoption);
    }
    async Clickoneditoption(){
      await this.clickElement(this.editoption);
    }
    async Enterthescrabqty(value){
      switch(value){
        case value='0':
          await this.sendKeys(this.scrabqty,value);
        case value='100000':
          await this.sendKeys(this.scrabqty,value);
        case value='1':
          await this.sendKeys(this.scrabqty,value);
      }
    }
    async selectthereason(reasoncode){
      await this.clickElement(this.reasonfield);
      await this.page.locator("//li[@aria-label='"+reasoncode+"']").click();
    }
    async entertheRemarks(){
      let remarksdetails="rejected material"
      await this.sendKeys(this.remarksfield,remarksdetails);
    }
    async selectthecostcentre(remarks){
      await this.clickElement(this.costcentrefield);
      await this.page.locator("//li[@aria-label='"+remarks+"']").click();
    }
     async selectthecostcentres(remarks){
      await this.page.waitForTimeout(1000);
      await this.clickElement(this.costcentrefield);
      await this.page.locator("//li[@aria-label='IPLWH-PERUNDURAI']").click();
    }
    async Clickonscraboption(){
          await this.clickElement(this.scrabfield);
    }
    async Clickonscraboptions(act_alert,alert_type){
      await this.clickElement(this.scrabfield);
      await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
    async clickonsumbit(informalert){     
          await this.page.waitForTimeout(1000);
          await this.clickElement(this.sumbitoption);
          let informmsg =await this.getText(this.informationmsg);
          informmsg =informmsg.trim();
          console.log('The exp message is -'+informmsg+'. and act message -'+informalert+'.');
          await this.toBeEqual(informmsg, informalert);     
    }
    async clickonsave(act_alert, alert_type){
      await this.clickElement(this.saveoption);
      await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }


    
}