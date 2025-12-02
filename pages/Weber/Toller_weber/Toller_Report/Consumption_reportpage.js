import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';


var general, assert;

export class Consumption extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
        //Locators for Tollerproduction @wtper
        this.materialfield=page.locator("//span[contains(text(),'Select material')]");
        this.materialsearchbutton=page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
        this.selectmaterial=page.locator("(//span[@class='ng-star-inserted'])[1]");
        this.searchbutton=page.locator("//button[normalize-space()='Search']");
        this.clearbutton=page.locator("//button[normalize-space()='Clear']");
        this.alertMessageText=page.locator('//h4[@class="text-green ng-star-inserted"]');
        this.processorderno=page.locator("//input[@id='processordno']");
        this.downloadicon=page.locator("//button[@class='btn btn-outline-primary btn-sm']");
        this.fromdate=page.locator("//button[@id='button-fromdate']//em[@class='fa-regular fa-calendar-days']");
        this.todate=page.locator("//button[@id='button-toDate']//em[@class='fa-regular fa-calendar-days']");
        this.previousmonth=page.locator("//button[@title='Next month']");
        this.monthlocator=page.locator("//select[@class='form-select'][1]");
        this.yearlocator=page.locator("//select[@title='Select year']");
        this.frmdterange=page.locator("//input[@id='fromdate']");
        this.todterange=page.locator("//input[@id='toDate']");
//exist locator
        this.Editicon=page.locator("(//button[@title='Edit Indicator'])[1]");
        this.deleteicon=page.locator("(//a[@title='Delete Indicator'])[1]");
        this.deleteoption=page.locator("//button[normalize-space()='Delete']")
        this.grdvalue=page.locator("//tbody//tr[1]/td[2]");
    }
    async selectthematerial(){
       let material="TA01010270002";
        await this.clickElement(this.materialfield);
        await this.sendKeys(this.materialsearchbutton,material);
        await this.clickElement(this.selectmaterial);
    }
    async clickonsearch(){
        await this.clickElement(this.searchbutton);
        await this.page.waitForTimeout(2000);
    }
    async clickonclearbutton(){
        await this.clickElement(this.clearbutton);
    }
    async Entertheprocessorderno(value){
        await this.sendKeys(this.processorderno,value);
    }
    async downloadoption(){
        await this.clickElement(this.downloadicon);
    }
    async Fromdaterange(date,month,year){
        // const year="2027";
        // const month="May";
        // const date="11";
        //sendkey thorw the pass to value.
        // const date="21/05/2024";
        // await this.sendKeys(this.frmdterange,date);
        // await this.page.locator("//input[@id='toDate']").fill(date);
         await this.clickElement(this.fromdate);
         await this.page.waitForTimeout(1000);
        //select the month field 
        const monthlist =await this.page.locator("//select[@title='Select month']//option").allTextContents();
          for(let i=0;i<monthlist.length;i++){
               if(monthlist[i].trim()==`${month}`)
            {
                console.log("month are matched");
                await this.page.selectOption('[aria-label="Select month"]',`${month}`);//await this.page.selectOption(locator,value);
                break;
              }
              console.log("month is not matched go next");
              //await this.clickElement(this.monthlocator);
              //await this.clickElement(this.previousmonth) //click on previous month
            }
            //select the year from the calendar
            await this.clickElement(this.yearlocator);
            const yearlist =await this.page.locator("//select[@title='Select year']//option").allTextContents();
            for(let i=0;i<yearlist.length;i++){
               if(yearlist[i].trim()==`${year}`)
            {
                console.log("year is matched");
                await this.page.selectOption('[aria-label="Select year"]',`${year}`);//await this.page.selectOption(locator,value);
                break;
              }
              console.log("Expected year is not matched");
            }
            //await this.page.waitForTimeout(3000);
            const datelist= await this.page.locator("//ngb-datepicker-month[@role='grid']//div[@role='row'][2]//following::div[@class='btn-light ng-star-inserted']").allTextContents();
            //  date select using loop
             for (const dt of datelist){
                if(await dt==date){
                 console.log("date is ready select");
                 await this.page.locator(`//div[@class="btn-light ng-star-inserted"][normalize-space()="${date}"]`).click();
                 console.log("date is selected");
                 await this.page.waitForTimeout(5000);
                   break;
                }
            }

        }
    async Todaterange(date,month,year){
    
    await this.clickElement(this.todate);
    await this.page.waitForTimeout(1000);
   //select the month field 
   const monthlist =await this.page.locator("//select[@title='Select month']//option").allTextContents();
     for(let i=0;i<monthlist.length;i++){
          if(monthlist[i].trim()==`${month}`)
       {
           console.log("month are matched");
           await this.page.selectOption('[aria-label="Select month"]',`${month}`);//await this.page.selectOption(locator,value);
           break;
         }
         console.log("month is not matched go next");
         //await this.clickElement(this.monthlocator);
         //await this.clickElement(this.previousmonth) //click on previous month
       }
       //select the year from the calendar
       await this.clickElement(this.yearlocator);
       const yearlist =await this.page.locator("//select[@title='Select year']//option").allTextContents();
       for(let i=0;i<yearlist.length;i++){
          if(yearlist[i].trim()==`${year}`)
       {
           console.log("year is matched");
           await this.page.selectOption('[aria-label="Select year"]',`${year}`);//await this.page.selectOption(locator,value);
           break;
         }
         console.log("Expected year is not matched");
       }
       //await this.page.waitForTimeout(3000);
       const datelist= await this.page.locator("//ngb-datepicker-month[@role='grid']//div[@role='row'][2]//following::div[@class='btn-light ng-star-inserted']").allTextContents();
       //  date select using loop
        for (const dt of datelist){
           if(await dt==date){
            console.log("date is ready select");
            await this.page.locator(`//div[@class="btn-light ng-star-inserted"][normalize-space()="${date}"]`).click();
            console.log("date is selected");
            await this.page.waitForTimeout(5000);
              break;
           }
       }
    }

}
