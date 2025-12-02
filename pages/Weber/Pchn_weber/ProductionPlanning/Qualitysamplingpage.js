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
export class Qualitysampling extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");
        
      this.search=page.locator("//span[normalize-space()='Search']");
      this.searchrecord=page.locator("//input[@placeholder='Search all Records']")
      this.samplingicon=page.locator("(//button[@title='First Sampling'])[1]");
      this.firstsampling=page.locator("//input[@id='firstsampling']");
      this.Continoussampling=page.locator("//input[@id='secondsampling']")
      this.datebefore=page.locator("//select[@id='productdate']");
      this.testcondition=page.locator("//select[@id='testcondition']");
      this.obersvedvalue=page.locator("(//input[@placeholder='Enter Observed Value'])[1]")
      this.save=page.locator("//button[normalize-space()='Save']");
      this.verifyQa=page.locator("//button[normalize-space()='Verify QC']")



    }


 async clickonsearchbutton(){

    await this.clickElement(this.search);

 }
 async Entertheproduct(prod){
    await this.page.waitForTimeout(1000);
    await this.sendKeys(this.searchrecord,prod);

 }
 async clickonfristsampling(sampling){
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.samplingicon)
    if (sampling=="first sampling"){
        await this.clickElement(this.firstsampling);   
    }else if(sampling=="continous sampling"){
        await this.clickElement(this.Continoussampling);
    }
   

 }
async selectthedatebefroeandtestcondition(){

    await this.clickElement(this.datebefore);
    await this.page.waitForTimeout(1000);
    await this.page.selectOption('(//select[@aria-label="Floating label select example"])[1]','9 Month from the date of Manufacturing');//await this.page.selectOption(locator,value);
   await this.clickElement(this.testcondition);
   await this.page.selectOption('(//select[@aria-label="Floating label select example"])[2]','Powder / water ratio 3: 1 by volume');
   // await this. page.getByLabel('Date Before Use').selectOption({ value: '3'});


}
async Entertheobervedvalue(){

    await this.page.waitForTimeout(1000);
     let qualitysamplinglist=await this.page.locator("//tbody/tr/td[6]").allTextContents();
     console.log("value of :" + qualitysamplinglist);
      
     for ( let i=0; i<qualitysamplinglist.length;i++){
         let value=qualitysamplinglist[i];
         await this.page.waitForTimeout(1000);
         let path=await this.page.locator("(//input[@placeholder='Enter Observed Value'])["+(i+1)+"]");//in xpath pass indexvalue  
         await this.sendKeys(path,value);
        
     }
}
async ClickonverifyQAoption(act_alert,alert_type){
    await this.clickElement(this.verifyQa);
    await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);

}
async Clickonsave(act_alert,alert_type){
    try{
        //await this.clickElement(this.save);
        await this.clickElement(this.verifyQa);
        await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
    }
    catch{
      await this.page.locator("//div[@type='button']").click();
    } 

}
}
