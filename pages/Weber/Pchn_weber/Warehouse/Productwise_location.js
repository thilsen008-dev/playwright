import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let getvalue;
export class Productwiselocation extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert=new AssertionUtil(this.page);
    

      // error msg
      this.alertMessageText=page.locator("//h4[@class='text-green ng-star-inserted']");
      this.errorMessageText=page.locator("//h4[@class='text-danger ng-star-inserted']");
      this.alertMessageclose = page.locator('(//button[@class="btn btn-outline-light btn-elevate mr-1 ng-star-inserted"])[1]');
      
      this.searchbutton=page.locator("//button[normalize-space()='Search']");
      this.productinfofield=page.locator("//p-multiselect[@formcontrolname='prodinfo']");
      this.prodsearchfield=page.locator("//input[@class='p-multiselect-filter p-inputtext p-component']");
      this.selecttheprod=page.locator("//li[@class='p-ripple p-element p-multiselect-item']");
      this.multiselect=page.locator("//div[@class='accordion-body']");

      this.download=page.locator("(//button[@class='btn btn-outline-primary btn-sm'])[1]");
      this.gridvalue=page.locator("//tbody/tr[1]/td[3]");

    }
     async clickonsearchbutton(){
        await this.clickElement(this.searchbutton);
     }
     async entertheproduct(){
        await this.page.waitForTimeout(3000);
        var getvalue= await this.getText(this.gridvalue);
        console.log("product info code"+ getvalue);
         await this.clickElement(this.productinfofield);
         await this.sendKeys(this.prodsearchfield,getvalue);
         await this.clickElement(this.selecttheprod);
         await this.clickElement(this.multiselect);//select the respective dropdown
        

     }
     async downloadoption(){
        await this.clickElement(this.download);
     }












}