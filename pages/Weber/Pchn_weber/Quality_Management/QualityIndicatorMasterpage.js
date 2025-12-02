/**@author: Senthil**/

import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';

var general, assert;


export class QualityIndicatorMaster extends GeneralMethod {
    constructor(page) {
        super();

        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Quality indicator master page elements
        this.addNewIndicatorBtn=page.locator("//span[@translate='WAREHOUSE.LABEL.ADDNEWINDICATOR']");
        this.firstItemEditBtn=page.locator("(//td[7]//*[@title='Edit Indicator'])[1]");
        this.firstItemDeleteBtn=page.locator("(//td[7]//*[@title='Delete Indicator'])[1]");
        this.searchAllRecordsIpf=page.locator("//input[@placeholder='Search all Records']");
        //Add Indicator Dialog
        this.indicatorNameIpf=page.locator("//input[@formcontrolname='indicatorname']");
        this.unitsIpf=page.locator("//input[@formcontrolname='indicatorunit']");
        this.indicatorTypeDrpDwn=page.locator("//span[@class='p-dropdown-label p-inputtext p-placeholder ng-star-inserted']");
        this.firstIndicatorTypeinDrpDwn=page.locator("(//*[@role='listbox']//li)[1]");
        this.secondIndicatorTypeDrpDwn=page.locator("(//*[@role='listbox']//li)[2]");
        this.cancelBtn=page.locator("//span[@translate='AUTH.GENERAL.CANCEL']");
        this.addIndicatorBtn=page.locator("//button[@type='button']//span[contains(text(),'Add Indicator')]");
        //Edit indicator Dialog
        this.updateIndicatorBtn=page.locator("//span[normalize-space()='Update Indicator']");
        this.editDlgCancelBtn=page.locator("//*[contains(text(), 'Cancel')]");
        //Delete indicator Dialog
        this.deleteDlgcancelBtn=page.locator("//button[normalize-space()='Cancel']");
        this.deleteBtn=page.locator("//button[normalize-space()='Delete']");

    }

    async clickOnAddnewIndicator(){
        await this.clickElement(this.addNewIndicatorBtn);
    }
    async enterIndicatorName(){
        await this.sendKeys(this.indicatorNameIpf,"New Indicator 123");
    }
    async enterIndicatorUnit(){
        await this.sendKeys(this.unitsIpf,"KGM");
    }
    async selectIndicatorType(){
        await this.clickElement(this.indicatorTypeDrpDwn);
        await this.clickElement(this.firstIndicatorTypeinDrpDwn);
    }
    async clickOnAddIndicator(){
        await this.clickElement(this.addIndicatorBtn);
    }
    async clickOnEditIndicatorButton(){
        await this.clickElement(this.firstItemEditBtn);
    }
    async clickOnDeleteIndicatorButton(){
        await this.clickElement(this.firstItemDeleteBtn);
    }

   async verifyAlertMsg(act_alert, alert_type){
         await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async searchCreatedIndicator(){
        await this.sendKeys(this.searchAllRecordsIpf,"New Indicator 123");
    }

    async selectdeleteinconfirmationDlg(){
        await this.clickElement(this.deleteBtn);
    }
    async editIndicatorUnit(){
        await this.clickElement(this.unitsIpf,"Unit 1");
    }
    async editIndicatorType(){
        await this.clickElement(this.indicatorTypeDrpDwn);
        await this.clickElement(this.secondIndicatorTypeDrpDwn);
    }
    async clickOnUpdateIndicator(){ 
        await this.clickElement(this.updateIndicatorBtn);
    }
    async clickOnCancelButton(){
        await this.clickElement(this.cancelBtn);
    }
    async cancelDeleteDlg(){
        await this.clickElement(this.deleteDlgcancelBtn);
    }
    async cancelEditDlg(){
        await this.clickElement(this.editDlgCancelBtn);
    }







};