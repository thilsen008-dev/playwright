import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
let binvalue;
let newstring;
export class Binlocation extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
      this.errorMessageText=page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
      this.alertMessageclose = page.locator("//div[@type='button']");


      this.addmenu=page.locator("//span[@translate='WAREHOUSE.LABEL.ADDBIN']");
      this.warehousefield=page.locator("//p-dropdown[@formcontrolname='warehousecode']");
      this.zonefield=page.locator("//span[normalize-space()='Select Zone Code']");
      this.areafield=page.locator("//span[normalize-space()='Select Area Code']");
      this.bincode=page.locator("//input[@id='binName']");
      this.bindescription=page.locator("//input[@id='binDescription']");
      this.bincategory=page.locator("//p-dropdown[@formcontrolname='bincategory']");
      this.binheight=page.locator("//input[@id='binHeight']");
      this.binwidth=page.locator("//input[@id='binWidth']");
      this.binlenth=page.locator("//input[@id='binDepth']");
      this.maxstocklevel=page.locator("//input[@id='maximumStackLevel']");
      this.binreference=page.locator("//p-dropdown[@formcontrolname='binreferencetype']").or(page.locator("(//span[normalize-space()='Select Warehouse Code'])[3]"));
      this.binmaxcapacity=page.locator("//input[@formcontrolname='binmaxallowweight']");
      this.bintype=page.locator("//p-dropdown[@formcontrolname='bintype']");
      this.materialhand=page.locator("//p-dropdown[@formcontrolname='mathandling']");
      this.status=page.locator("//label[normalize-space()='Active']")
      this.sumbit=page.locator("//button[normalize-space()='Submit']");
      this.searchrecord=page.locator("//input[@placeholder='Search all records']");
      this.editicon=page.locator("//tbody/tr/td[19]/a[1]");
      this.delete=page.locator("//tbody/tr/td[19]/a[2]");

    }

 async clickonaddoption(){
    await this.clickElement(this.addmenu)

 }
 async selectthewarehouse(warehousecode){
      
   await this.clickElement(this.warehousefield);
   //await this.page.waitForTimeout(2000);
   await this.page.locator("//ul[@class='p-dropdown-items ng-star-inserted']")
   .locator("li",{
      hasText:`${warehousecode}`
   }).click();

 }
  async selectthezone(){
   await this.clickElement(this.zonefield);
   const selectzone=await this.page.locator("(//li[@role='option'])[1]");
   selectzone.click();

  }
 async selectthearea(){
   await this.page.waitForTimeout(1000);
   await this.clickElement(this.areafield);
   await this.page.waitForTimeout(1000);
   const selectzone=await this.page.locator("(//li[@role='option'])[1]");
   selectzone.click();


 }
 async Enterthebincode(bincodes){
       await this.clickElement(this.bincode);
       var text = bincodes; //"BB17"or "SYN00099";
       var newdate=new Date();
       //var currentdate=newdate.getMinutes();
       var currentdate1=newdate.getMilliseconds();
       var getPart = text.replace(/[^\d.]/g, ''); // returns 17 OR 00099
       var num = parseInt(getPart); // returns 17 OR 99
        //  var newVal = num + 1; // returns 100
       var reg = new RegExp(num.toString()); // create dynamic regexp
       newstring = text.replace(reg, currentdate1.toString()); // returns SYN000100
        //  console.log(num);
        //  console.log(newVal);
        //  console.log(reg);
       console.log(newstring);
       await this.sendKeys(this.bincode,newstring);

 }  
 async Enterthebindescription(description){  
   await this.clickElement(this.bindescription);
   await this.sendKeys(this.bindescription,description);
 }
 async selectbincategory(){
   await this.page.waitForTimeout(1000);
   await this.clickElement(this.bincategory);
   await this.page.waitForTimeout(1000);
   const selectcategory=await this.page.locator("(//li[@role='option'])[1]");
   selectcategory.click();
      
 }
 async Enterbinheight(heightvalue){
   await this.clear(this.binheight);
   await this.clickElement(this.binheight);
   await this.sendKeys(this.binheight,heightvalue);

 }
 async Enterbinweight(weightvalue){
   await this.clear(this.binwidth);
   await this.clickElement(this.binwidth);
   await this.sendKeys(this.binwidth,weightvalue);

 }
 async Enterbinlength(lengthvalue){
   await this.clear(this.binlenth);
   await this.clickElement(this.binlenth);
   await this.sendKeys(this.binlenth,lengthvalue);
 }
 async Entermaximumstacklevel(maxvalue){
   await this.clickElement(this.maxstocklevel);
   await this.sendKeys(this.maxstocklevel,maxvalue);
   
 }
 async selectbinreference(){
   await this.page.waitForTimeout(1000);
   await this.clickElement(this.binreference);
   const selectbinreference=await this.page.locator("(//li[@role='option'])[1]");
   selectbinreference.click();

 }
async Entermaxcapacity(){
   await this.clickElement(this.binmaxcapacity);
   await this.page.waitForTimeout(1000);
   await this.sendKeys(this.binmaxcapacity,"10");
 }

async selectbintype(){
   await this.page.waitForTimeout(1000);
   await this.clickElement(this.bintype);
   const selectbintype=await this.page.locator("(//li[@role='option'])[1]");
   selectbintype.click();


}
async selectmaterialhandling(){
   await this.page.waitForTimeout(1000);
   await this.clickElement(this.materialhand);
   const selectmaterialhand=await this.page.locator("(//li[@role='option'])[1]");
   selectmaterialhand.click();
}
async selectstatus(){
   await this.clickElement(this.status);

}
async Enterthesearchrecord(){
  //bin value get from alertmsge
   await this.sendKeys(this.searchrecord,binvalue)
}
async clickoneditoption(){
   await this.page.waitForTimeout(2000);
   await this.clickElement(this.editicon);
}
async clickonsubmit(act_alert,alert_type){
  await this.page.waitForTimeout(3000);
  await this.clickElement(this.sumbit);
  let expMessage1 = await this.getText(this.alertMessageText);
  expMessage1 = expMessage1.trim();
  const value=expMessage1;
  const getmsg=value.split('-');
  binvalue=getmsg[0];
  const binname=getmsg[1];
  console.log(binvalue);
  console.log(binname);
  console.log('The exp message is -' + binname+ '. and act message -' + act_alert + '.');
  await this.toBeEqual(binname, act_alert);
  await this.clickElement(this.alertMessageclose);
}
async clickondeleteoption(act_alert,alert_type){

  await this.page.waitForTimeout(3000);
  await this.clickElement(this.delete);
  await this.page.locator("//button[normalize-space()='Delete']").click();
  let expMessage1 = await this.getText(this.alertMessageText);
  expMessage1 = expMessage1.trim();
  const value=expMessage1;
  const getmsg=value.split('-');
  binvalue=getmsg[0];
  const binname=getmsg[1];
  console.log(binvalue);
  console.log(binname);
  console.log('The exp message is -' + binname+ '. and act message -' + act_alert + '.');
  await this.toBeEqual(binname, act_alert);
  await this.clickElement(this.alertMessageclose);

}

}