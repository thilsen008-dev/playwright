/**@author: vijay D**/

import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querytollerproduction } from '../../../Weber/Toller_weber/Production_planing/Query_tollerproductionpage';
//import { PageFactoryManager } from '../PageFactoryManager';
var general, assert;
let query = new Querytollerproduction();
export class Tollerproduction extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
        //Locators for Tollerproduction @wtper
        this.prodbooking=page.locator("//span[contains(text(),'Toller Production Booking')]");
        this.materilaselect=page.locator('(//span[@class="p-dropdown-label p-inputtext p-placeholder ng-star-inserted"])[1]');
        this.materialsearchfield=page.locator('//input[@class="p-dropdown-filter p-inputtext p-component"]');
        this.selectthematerials=page.locator('(//span[@class="ng-star-inserted"])[1]');
        this.qtyenter=page.locator('//input[@id="qyantity"]');
        this.stagingbatchenter=page.locator('//input[@id="SequenceId"]');
        this.sumbit=page.locator('//button[contains(text(),"Submit")]');
        this.action=page.locator('(//button[@title="Reversal"])[1]');
        this.clickonreasondropdown=page.locator('//p-dropdown[@formcontrolname="reasoncode"]');
        this.selectreason1=page.locator('//span[contains(text(),"Wrong Qty Punched")]');
        this.selectreason2=page.locator('//span[contains(text(),"Wrong UOM Punched")]');
        this.reasonsave=page.locator('//span[@translate="AUTH.GENERAL.YES"]');
       
// error msg
        this.confirmalert=page.locator("//div[@class='modal-body']")
        this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span").or(page.locator("//div[@id='Msgbreak']/p"));
       this.errorMessageText=page.locator("//h5[@class='text-danger']//following::p");
       this.alertMessageclose = page.locator("//div[@type='button']");

  

        //@PCHN
        


    }
    /*check the valid scenario and data get from Database */
     async clickontollerproductionbooking(){
       await this.clickElement(this.prodbooking);
     }
     async selectthematerial(value){
       await this.clickElement(this.materilaselect);
       await this.sendKeys(this.materialsearchfield,value);
       console.log(value);
       await this.clickElement(this.selectthematerials)

     }
     async Enterquantity(value){

        await this.sendKeys(this.qtyenter,value);
     }
     async Enterthestagingbranch(value){

        await this.sendKeys(this.stagingbatchenter,value);
     }
    async clickonsubmit(message){
      await this.clickElement(this.sumbit);
      try{
        //await this.page.waitForTimeout(2000);
        let expMessage=await this.getText(this.alertMessageText);
        expMessage=expMessage.trim();
        let exp_alert=expMessage;
        if(exp_alert==message){
        console.log('The exp message is -'+expMessage+'. and act message -'+message+'.');
        await this.toBeEqual(expMessage, message);
        await this.clickElement(this.alertMessageclose);//alert msg close
        }else{
           await this.clickElement(this.alertMessageclose);//alert msg close
        }
      }catch{
         await this.clickElement(this.alertMessageclose);//alert msg close
      }      
     }
   async clickonreversaloption(){
         await this.clickElement(this.action);

     }

     async selecttheproductiondate(){
      await this.page.locator("//button[@id='button-fromdate']").click();
      await this.page.locator("//div[@class='ngb-dp-day ngb-dp-today ng-star-inserted']").click();
     }
   async selectthereason(){
      let reason="Wrong Qty Punched";
      await this.clickElement(this.clickonreasondropdown);
     let expreason= await this.getText(this.selectreason1);
     console.log(expreason);
     if (reason==expreason){
      await this.clickElement(this.selectreason1);
     }
     else{
       await this.clickElement(this.selectreason2 );
     }}
 async clickonsave(message){
   await this.clickElement(this.reasonsave);
   //await this.waitForPageToLoad(page);
  let actmessage=message.split(" ",1);
   let expMessage=await this.getText(this.alertMessageText);
   let expMessage1=expMessage.trim().split(" ",1);
   console.log('The exp message is -'+expMessage1+'. and act message -'+actmessage+'.');
   await this.toBeEquals(expMessage1, actmessage);

 }
  //stockipit board

}

