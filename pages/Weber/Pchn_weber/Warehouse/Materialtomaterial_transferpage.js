import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from './Query_warehousepage';
//const{Querystockdecrease}=require('../../../../../pages/Weber/Pchn_weber/Warehouse/Query_warehousepage');
let query = new Querystockdecrease();
var assert;
let general = new GeneralMethod();
let getvalue;
export class Materialtomaterial extends GeneralMethod {
  constructor(page) {
    super();
    this.page = page;
    general = new GeneralMethod(this.page);
    assert = new AssertionUtil(this.page);

    // error msg
    this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span").or(page.locator('//div[@id="Msgbreak"]//p'));
    this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
    this.alertMessageclose = page.locator("//div[@type='button']");


    this.palletid = page.locator("//p-autocomplete[@formcontrolname='palletID']");
    this.palletlabel = page.locator("//p-autocomplete[@formcontrolname='palletLabel']");
    this.search = page.locator("//button[normalize-space()='Search']");
    this.searchfield = page.locator("//input[@placeholder='Search all Records']");
    this.checkbox = page.locator("//tbody/tr[1]/td[1]//div[2]");
    this.entreqty = page.locator("(//input[@id='binDescription'])[1]");
    this.Remarks = page.locator("//input[@id='reductionRemarks']");
    this.materialselect = page.locator("//p-dropdown[@formcontrolname='tomaterial']");
    this.materialsearch = page.locator("(//input[@class='p-dropdown-filter p-inputtext p-component'])[1]");
    this.batchselect = page.locator("//p-dropdown[@formcontrolname='batch']//div[@aria-label='dropdown trigger']");
    this.batchsearch = page.locator("//input[@class='p-dropdown-filter p-inputtext p-component']");
    this.submit = page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
    this.save = page.locator("//span[@translate='AUTH.GENERAL.SAVE']");


  }
  async Enterthepalletid(SITECODE) {
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.palletid);
    let id = await query.palletidmtm(SITECODE)
    await this.page.keyboard.type(id);
  }
  async Enterthepalletlabel(siteCode) {
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.palletlabel);
    let id = await query.palletlabelmtm(siteCode)
    await this.page.keyboard.type(id);
  }
  async Clickonsearch() {
    await this.clickElement(this.search);
  }
  async searchthefromproduct() {
    let prod = await query.fromproduct();
    await this.sendKeys(this.searchfield, prod);
  }
  async searchthefgproduct() {
    let prod = await query.fgproduct();
    await this.sendKeys(this.searchfield, prod);
  }
  async Selectthecheckbox() {
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.checkbox);
  }
  async Entertheqty(value) {
    switch (value) {
      case value = "1":
        await this.sendKeys(this.entreqty, value);
        break;
      case value = "0":
        await this.sendKeys(this.entreqty, value);
        break;
      case value = "1000":
        await this.sendKeys(this.entreqty, value);
        break;
      default:
        await this.clickElement(this.alertMessageclose);
        break;
    }
    // if(value=='1'){
    // await this.sendKeys(this.entreqty,value);
    // }else if(value=='0')
    // {
    // await this.sendKeys(this.entreqty,value);
    // }else if(value=='1000'){
    //  await this.sendKeys(this.entreqty,value);
    // }

  }
  async EntertheRemarks() {
    var text = "QA Testing"
    await this.sendKeys(this.Remarks, text);

  }
  async selectthematerial(producttype, siteCode) {
    if (producttype == 'FG') {
      let material = await query.Tomaterialselctforpchn(siteCode);
      //var material="TG03019530704";
      await this.clickElement(this.materialselect);
      await this.sendKeys(this.materialsearch, material);
      await this.page.waitForTimeout(1000);
      await this.page.locator("//span[@class='ng-star-inserted']").click();
    } else if (producttype == 'RM') {
      let material = await query.TomaterialselctforSG(siteCode)
      await this.clickElement(this.materialselect);
      await this.sendKeys(this.materialsearch, material);
      await this.page.waitForTimeout(1000);
      await this.page.locator("//span[@class='ng-star-inserted']").click();
    } else {
      console.log("Value is not coming");
    }
  }
  async selectthebatch() {
    let batchno = "bat112023";
    await this.clickElement(this.batchselect);
    await this.page.waitForTimeout(1000);
    await this.sendKeys(this.batchsearch, batchno);
    await this.page.locator("//span[@class='ng-star-inserted']").click();

  }
  async Clickonsubmit() {
    await this.clickElement(this.submit);
  }

  async clickonsubmits(act_alert, alert_type) {
    if (act_alert == "Select Correct Stock.") {
      await this.page.locator("//html/body").click();
      await this.page.waitForTimeout(3000);
      await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    } else {
      await this.page.waitForTimeout(1000);
      await this.clickElement(this.submit);
      await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }
  }
  async Clickonsave(act_alert, alert_type) {
    if (alert_type == 'successful') {
      await this.clickElement(this.save);
      let expMessage = await this.getText(this.alertMessageText);
      expMessage = expMessage.split(",");
      let value = expMessage[0];
      console.log("splitedvalue:" + value);
      expMessage = value.trim();
      console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
      if (expMessage == act_alert) {
        await this.toBeEqual(expMessage, act_alert);
      }
      //await this.toBeEqual(expMessage, act_alert);
      //await this.waitForSeconds(this.page,2000); 
      await this.clickElement(this.alertMessageclose);
    } else if (alert_type == 'warning') {
      await this.clickElement(this.save);
      await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
      await this.clickElement(this.alertMessageclose);
    } else {
      await this.clickElement(this.alertMessageclose);
      console.log("alert message closed");

    }
  }
  //WPER plant method
  async selectthematerial_wper(siteCode) {
    //get the material details from grid
    let grid = await this.page.locator("//tr/td [2]");
    let message = await this.getText(grid);
    console.log("value:" + message)
    message = message.split(" ");
    let value = message[0];
    let sp = value.split("-");
    let splitedvalue = sp[0];
    //console.log("splitedvalue:" + splitedvalue);
    //get the uom details from grid
    let UOM = await this.page.locator("//tr/td [5]").textContent();
    console.log("value:" + UOM)
    UOM = UOM.split(" ");
    let splitedUOM = UOM[1];
    console.log("splitedUOMValue:" + splitedUOM);
    await this.page.waitForTimeout(1000);
    let material = await query.Tomaterialselct(splitedvalue, splitedUOM, siteCode);
    //console.log("value:" + material);
    await this.clickElement(this.materialselect);
    await this.sendKeys(this.materialsearch, material);
    await this.page.locator("(//span[@class='ng-star-inserted'])[1]").click();//p-dropdownitem[@class='p-element ng-star-inserted'][1]
  }
  async selectthebatch_wper() {
    await this.clickElement(this.batchselect);
    await this.page.waitForTimeout(1000);
    await this.page.locator("(//span[@class='ng-star-inserted'])[1]").click();

  }
  async Clickonsave_wper(act_alert) {
    try {
      await this.clickElement(this.save);
      let expMessage = await this.getText(this.alertMessageText, this.errorMessageText);
      expMessage = expMessage.split(",");
      let value = expMessage[0];
      console.log("splitedvalue:" + value);
      expMessage = value.trim();
      console.log("alert:" + expMessage);
      console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');

    } catch {
      await this.clickElement(this.alertMessageclose);
      console.log("alert message closed");
    }

  }

}