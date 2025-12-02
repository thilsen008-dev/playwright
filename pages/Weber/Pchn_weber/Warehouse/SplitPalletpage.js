import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';

var general, assert;
let query = new Querystockdecrease();

export class SplitPallet extends GeneralMethod {
  constructor(page) {
    super();
    this.page = page;
    general = new GeneralMethod(this.page);
    assert = new AssertionUtil(this.page);


    // error msg
    //this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span"); //Dynamic message
    this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
    this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
    this.alertMessageclose = page.locator("//div[@type='button']");
    //split page elements
    this.palletIdIpf = page.locator("//*[@formcontrolname='palletInfo']//*[@type='text']");
    this.palletLabelIpf = page.locator("//*[@formcontrolname='palletlabel']//*[@type='text']");
    this.searchBtn = page.locator("//button[normalize-space()='Search']");
    this.clearBtn = page.locator("//button[normalize-space()='Clear']");
    this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
    this.submitBtn = page.locator("//span[text()='Submit']");
    this.enterFirstTransQty = page.locator("(//*[@placeholder='Enter Transfer Qty'])[1]");
  }

  async clickonSearch() {
    await this.clickElement(this.searchBtn);

  }
  async clickOnClear() {
    await this.clickElement(this.clearBtn);
  }
  async enterPalletId(siteCode) {
    if (siteCode == 'PCHN') {
      await this.sendKeys(this.palletIdIpf, "PCHNP0009");
    }
    else if (siteCode == 'WPER') {
      await this.sendKeys(this.palletIdIpf, "WPERPALLETFG");
    }
  }
  async enterPalletLabel(siteCode) {
    let label = await query.getdifferentStatuslabel('Available', siteCode)
    await this.sendKeys(this.palletLabelIpf, label);
  }
  async clickOnSubmit() {
    await this.clickElement(this.submitBtn);
  }
  async enterTransferQty(TranQty) {
    await this.sendKeys(this.enterFirstTransQty, TranQty);
  }
  async verifyAlertMsg(act_alert, alert_type) {
    await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
  }





}