import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';

var general, assert;
let query = new Querystockdecrease();

export class LabelReprint extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);


        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Page elements
        this.PalletIdIpf=page.locator("//*[@formcontrolname='palletid']//*[@role='searchbox']");
        this.palletLabelIpf=page.locator("//*[@formcontrolname='PalletLabel']//*[@role='searchbox']");
        this.productInfoDrpDwn=page.locator("//div[@class='p-dropdown p-component']");
        this.printOptionBtn=page.locator("//tbody/tr[1]/td[11]/a[1]");
        this.searchBtn=page.locator("//button[normalize-space()='Search']");
        this.clearBtn=page.locator("//span[@translate='Clear']");
        this.searchAllRecordsField=page.locator("//input[@placeholder='Search all Records']");
        this.suggestionValue=page.locator("(//*[@role='listbox']//li)[1]");
        this.firstProductInfoDrpDwn=page.locator("(//ul[@role='listbox']//li)[1]");

        //

    }

    async enterPalletId(){
        await this.sendKeys(this.PalletIdIpf,"PCHNP0107")
    }
    async enterDeletedPalletId(){
        await this.sendKeys(this.PalletIdIpf,"PCHNP0052");
    }
    async clickOnSearch(){
        await this.clickElement(this.searchBtn);

    }
    async clickOnClear(){
        await this.clickElement(this.clearBtn);
    }
    async enteravailablelabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Available", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async enterBlockedlabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Blocked", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async enterPickedlabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Picked", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async enterReservedlabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Reserved", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async enterReworkDeclarationlabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Rework Declaration", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async enterDispatchedlabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Dispatched", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async enterQualityPendinglabel(siteCode) {
        let availableLebel = await query.getdifferentStatuslabel("Quality Pending", siteCode);
        await this.sendKeys(this.palletLabelIpf, availableLebel);
    }
    async selectSuggestionValue(){
        await this.clickElement(this.suggestionValue);
    }
    async clickOnPrint(){
        await this.clickElement(this.printOptionBtn);
    }
    async verifyAlertMsg(act_alert, alert_type){
        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
   }
   async selectMaterialinDrpDwn(){
        await this.clickElement(this.productInfoDrpDwn);
        await this.clickElement(this.firstProductInfoDrpDwn);
   }



    
}