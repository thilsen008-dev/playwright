import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
let general=new GeneralMethod();

let assert,gridvalue;

export class Qualityspecification extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
       // general = new GeneralMethod(this.page);
       // assert=new AssertionUtil(this.page);
        //Locators for Tollerproduction @wtper
       this.productcode=page.locator("//p-dropdown[@formcontrolname='productInfo']");
       this.productselect=page.locator("//p-dropdownitem[@class='p-element ng-star-inserted']");
       this.search=page.locator("//span[@translate='AUTH.GENERAL.SEARCH']");
       this.assignindicator=page.locator("//span[@translate='WAREHOUSE.LABEL.ASSINGNNEWINDICATOR']");
       this.quantityindicator=page.locator("//p-dropdown[@formcontrolname='IndicatorId']//span");
       this.indicatorselect=page.locator("//p-dropdownitem[@class='p-element ng-star-inserted']");
       this.condition=page.locator("//select[@id='warehousecode']");
       this.selectcondition=page.locator("//select[@aria-label='Floating label select example']//option[2]");
       this.entervalue=page.locator("//input[@id='SpecificValue']");
       this.add=page.locator("//span[normalize-space()='Add']");
       this.cancel=page.locator("//span[normalize-space()='Cancel']")
       this. editoption=page.locator("//tbody/tr[1]/td[11]/button[1]/em");
       this.contionussampling=page.locator("//input[@id='addindicator']");
       this.update=page.locator("//span[normalize-space()='Update']");
       this.delete=page.locator("(//td[11]/button[2])[1]");
       this. confirmdelete=page.locator("//span[@translate='AUTH.GENERAL.DELETE']");

       // error msg
      this.confirmalert=page.locator("//div[@class='modal-body']")
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");
    }

    async selectthematerial(value){
     await this.clickElement(this.productcode);
     await this.page.waitForTimeout(1000);
     await this.page.keyboard.type(value);
     await this.clickElement(this.productselect);
    }


    async clickonsearchbutton(){ 
        await this.clickElement(this.search);
    }
    async Warningalertmessage(){ 
        await this.toHaveText(this.errorMessageText,'Select Product to proceed..')
        await this.clickElement(this.alertMessageclose);
    }

    async clickonassignnewindicator(){
        await this.clickElement(this.assignindicator);

    }
    async selectquantityindicator(){
        await this.clickElement(this.quantityindicator);
        await this.page.keyboard.type("water adsorption");
        await this.clickElement(this.indicatorselect)
    }
    async selectthecondition(condition){
        await this.clickElement(this.condition);
        await this.page.selectOption('[aria-label="Floating label select example"]',`${condition}`);
        await this.page.locator("//html/body").click();


    }
    async Enterthevalue(){
        await this.page.waitForTimeout(1000);
        await this.sendKeys(this.entervalue,"10");

    }
    async Clickonaddbutton(act_alert,alert_type){
        await this.clickElement(this.add);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

    }
    async clickoncanceloption(){
        await this.clickElement(this.cancel);
    }
    async clickoneditoption(){
        await this.clickElement(this.editoption);
    }
    async selecttherangeandcontinuesampleing(){
        await this.sendKeys(this.entervalue,"15");
        await this.clickElement(this.contionussampling);
    }
   async Clickonupdateoption(act_alert,alert_type){
        await this.page.waitForTimeout(1000);
        await this.clickElement(this.update);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
        
   }
   async Clickondeleteoption(act_alert,alert_type){
        await this.clickElement(this.delete);
        await this.clickElement(this.confirmdelete);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

   }
   async clickondeleteicon(){
       await this.clickElement(this.delete);
   }
   async confirmationalertmessage(){
         let alert=await this.getText(this.confirmalert);
         console.log("Text :"+alert);
         await this.toHaveText(this.confirmalert,'Are you sure to permanently delete the Quality Indicator?')
       
   }


}