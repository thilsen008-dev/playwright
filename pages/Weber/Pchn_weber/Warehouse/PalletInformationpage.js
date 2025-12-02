import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { expect } from 'playwright/test';

var general, assert;
let query = new Querystockdecrease();

export class PalletInformation extends GeneralMethod {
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
    this.palletInfoIpf = page.locator("//input[@id='autocomplete']");
    this.searchBtn = page.locator("//button[normalize-space()='Search']");
    this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");
    this.palletStatuselement = page.locator("(//table[@role='table']//tbody//td[4]//following::span)[1]");

  }

  async clickonSearch() {
    await this.clickElement(this.searchBtn);

  }

  async clickonClear() {
    await this.clickElement(this.clearBtn)
  }

  async enterPalletInput(siteCode) {
    let input = await query.getdbrecentpalletid(siteCode);
    await this.sendKeys(this.palletInfoIpf, input);

  }

  async checkAvailablestatus(siteCode) {
    await this.page.waitForTimeout(1000);
    let availableLabel = await query.getdifferentStatuslabel("Available", siteCode);
    console.log(availableLabel);
    await this.sendKeys(this.palletInfoIpf, availableLabel);
  }

  async checkBlockedStatus(siteCode) {
    await this.page.waitForTimeout(1000);
    let blockedLabel = await query.getdifferentStatuslabel("Blocked", siteCode);
    console.log("Blocked label", blockedLabel);
    await this.sendKeys(this.palletInfoIpf, blockedLabel);
  }

  async checkReservedStatus(siteCode) {
    await this.page.waitForTimeout(1000);
    let reservedLabel = await query.getdifferentStatuslabel("Reserved", siteCode);
    await this.sendKeys(this.palletInfoIpf, reservedLabel);
  }
  async checkPickedStatus(siteCode) {
    await this.page.waitForTimeout(1000);
    let pickedLabel = await query.getdifferentStatuslabel("Picked", siteCode);
    await this.sendKeys(this.palletInfoIpf, pickedLabel);
  }

  async checkpalletStatus(ExpStatus) {
    await this.page.waitForTimeout(1000);
    const actPalletStatus = await this.getText(this.palletStatuselement);
    await this.page.waitForTimeout(500);
    console.log(actPalletStatus);
    console.log('The exp status is -' + actPalletStatus + '. and act status -' + ExpStatus + '.');
    //await this.toBeEqual(actPalletStatus, ExpStatus);
    await expect.soft(actPalletStatus).toBe(ExpStatus);
  }


}