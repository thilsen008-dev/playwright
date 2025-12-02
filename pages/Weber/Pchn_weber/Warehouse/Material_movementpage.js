import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var assert;
let general=new GeneralMethod();
let prod;
export class Materialmovement extends GeneralMethod {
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
      this.searchoption=page.locator("//button[normalize-space()='Search']");
      this.materialfield=page.locator("//p-dropdown[@formcontrolname='material']")
      this.materialsearchfield=page.locator("(//input[@class='p-dropdown-filter p-inputtext p-component'])[1]");
      this.Grnmvttab=page.locator('//ul[@class="nav-tabs nav ng-star-inserted"]/li[1]');
      this.consumptionmvttab=page.locator('//ul[@class="nav-tabs nav ng-star-inserted"]/li[2]');
      this.Deliverymvttab=page.locator('//ul[@class="nav-tabs nav ng-star-inserted"]/li[3]');
      this.productionmvttab=page.locator('//ul[@class="nav-tabs nav ng-star-inserted"]/li[4]');
      this.selectmaterial=page.locator('//p-dropdownitem[@class="p-element ng-star-inserted"]/li[1]')
    }

    async clickonclear(){
        await this.clickElement(this.clearoption);

    }
    async Clickonsearch(act_alert,alert_type){
        try{
            await this.page.waitForTimeout(1000);
            await this.clickElement(this.searchoption);
            await general.alertCapture(act_alert, alert_type,this.alertMessageText,this.errorMessageText,this.alertMessageclose);
        }catch{
            await this.clickElement(this.searchoption);
        }
        
    }
    async selectthematerial(prod){
        await this.clickElement(this.materialfield)
        await this.sendKeys(this.materialsearchfield,prod);
        await this.clickElement(this.selectmaterial);
    }
    async viewmovementdetails(){
        await this.clickElement(this.Grnmvttab);
        await this.clickElement(this.consumptionmvttab);
        await this.clickElement(this.Deliverymvttab);
        await this.clickElement(this.productionmvttab);
    }
}