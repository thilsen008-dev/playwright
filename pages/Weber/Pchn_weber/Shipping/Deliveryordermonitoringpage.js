/**@author: vijay D**/

import { expect } from '@playwright/test';
import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
//import { PageFactoryManager } from '../PageFactoryManager';
var general, assert;
let getvalue;
export class Deliveryordermonitoring extends GeneralMethod {
  constructor(page) {
    super();
    this.page = page;
    general = new GeneralMethod(this.page);
    assert = new AssertionUtil(this.page);
    //Locators for Tollerproduction @wtper
    this.clearbutton = page.locator("//button[@id='clear']");
    this.searchbutton = page.locator('//button[@id="submit"]');
    this.DOfieled = page.locator('//*[@formcontrolname="donumber"]');
    this.DOnumberfield = page.locator('//input[@role="searchbox"]');
    this.actionbutton = page.locator('(//em[@class="fa-regular fa-eye fa-lg text-primary"])[1]');
    this.inwardbutton = page.locator('//tbody/tr[1]/td[9]/button[1]');
    //this.pickqty=page.locator('(//input[@id="binDescription"])[1]');
    this.pickqty = page.locator("(//input[@id='binDescription'][@autocomplete='off'])[1]");
    this.savethepick = page.locator('//button[normalize-space()="Pick Pallet"]');
    //error
    this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
    this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
    this.alertMessageclose = page.locator("//div[@type='button']");

    this.deliverydetails = page.locator('//span[@translate="WAREHOUSE.LABEL.DELIVERYDETAILS"]');
    this.viewpalletdetails = page.locator('(//div[@class="accordion-header"]//following::div)[7]//button');
    this.deletethepallet = page.locator('//tbody/tr[1]/td[9]');
    this.unpickthepallet = page.locator('//span[@translate="AUTH.GENERAL.UNPICK"]');
    this.getgridvalue = page.locator("//tr[2]/td[1]");
    this.scantpalletlabel = page.locator("//input[@id='Scanpallet']");
    this.pickpalletoption = page.locator("(//span[@translate='WAREHOUSE.LABEL.PICKINGPALLET'])[1]");
    this.backoption = page.locator("(//button[@id='kt_aside_toggle'])[2]");
    this.picksearch = page.locator("//button[@type='submit']");
    this.picktosave = page.locator("//button[normalize-space()='Transfer & Pick Pallet']");
    this.closedelivery = page.locator("//span[normalize-space()='Close Delivery']");
    this.lorryreceipt = page.locator("//input[@formcontrolname='Lreceipt']");
    this.cnfirmoption = page.locator("//button[normalize-space()='Yes']");

  }
  async clickonclearoption() {
    await this.clickElement(this.clearbutton);
  }

  async entertheDOnumber(value) {
    let text = value.toString();
    // await this.page.waitForTimeout(2000);
    await this.clickElement(this.DOfieled);
    await this.sendKeys(this.DOnumberfield, text);
    console.log("Do number is :" + text);

  }
  async clickonsearchoption() {
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.searchbutton);
  }
  async cickonactionbutton() {
    await this.clickElement(this.actionbutton);
  }
  async cickonactionbutton() {
    await this.clickElement(this.actionbutton);
  }
  async clickoninward() {
    await this.clickElement(this.inwardbutton);
    await this.page.waitForTimeout(2000);
  }
  async enterthepickedqty() {
    let shouldBreak = true;
    await this.clickElement(await this.page.locator("//button[@class='p-ripple p-element p-paginator-last p-paginator-element p-link ng-star-inserted']"));//clcik on >> option
    const pagination = await this.page.locator("//span[@class='p-paginator-pages ng-star-inserted']/button");
    const pageincount = await pagination.count();
    await this.clickElement(await this.page.locator("//button[@class='p-ripple p-element p-paginator-first p-paginator-element p-link ng-star-inserted']"))
    for (let H = 0; H < pageincount; H++) {
      if (!shouldBreak) {
        break;
      }
      await this.clickElement(await this.page.locator(`//span[@class='p-paginator-pages ng-star-inserted']/button[${H + 1}]`));
      //inside of grid pallet label check and pick the label
      const rowLocator = await this.page.locator('//tbody/tr');//tbody/ tr
      const rowCount = await rowLocator.count();
      for (let i = 0; i < rowCount; i++) {
        const firstclumnvalue = await rowLocator.nth(i).locator('td').nth(3).textContent();//tbody/ tr[6]/td[4]//span
        if (firstclumnvalue?.trim() == 'Available') {
          const palletlabel = await rowLocator.nth(i).locator('td').nth(1).textContent();
          let qty = await rowLocator.nth(i).locator('td').nth(5).textContent();
          let value = qty.split(" ")[0];//space splitted
          let value1 = parseFloat(value);
          let value2 = value1 % 1
          if (value2 == 0) { // decimal value not allowed & numeric format
            await this.page.waitForTimeout(2000);
            const qtyfiled = await this.page.locator(`//tbody/tr[${(i + 1)}]/td[12]//input[@id='binDescription'][@autocomplete='off']`);
            await this.clickElement(qtyfiled);
            console.log(qtyfiled);
            await this.sendKeys(qtyfiled, value);//string value passed
            console.log(`Row index: ${i}`);
            console.log("text:" + value);
            console.log('Palletlabel:' + palletlabel);
            shouldBreak = false;
            break;
          } else {
            console.log("decimal value not allowed");
          }
        }
      }
    }

  }
  //successfull alert msg
  async savethepickpallet(act_alert) {
    await this.clickElement(this.savethepick);
   // await this.clickElement(this.savethepick);
    let expMessage = await this.getText(this.alertMessageText);
    expMessage = expMessage.trim();
    console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
    await this.toBeEqual(expMessage, act_alert);
    await this.clickElement(this.alertMessageclose);//alert msg close
    //await this.waitForSeconds(this.page,2000); 
  }
  //Red colour error message alert msg
  async savethepickpallets(act_alert) {
    await this.clickElement(this.savethepick);
    let expMessage = await this.getText(this.errorMessageText);
    expMessage = expMessage.trim();
    console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
    await this.toBeEqual(expMessage, act_alert);
    //await this.waitForSeconds(this.page,2000); 
    await this.clickElement(this.alertMessageclose);//alert msg close

  }
  async viewthedeliverydetails() {
    await this.clickElement(this.deliverydetails);
    await this.clickElement(this.viewpalletdetails);
  }
  async unpickthepalletid(act_alert) {
    await this.clickElement(this.deletethepallet);
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.unpickthepallet);
    let expMessage = await this.getText(this.alertMessageText);
    expMessage = expMessage.trim();
    console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
    await this.toBeEqual(expMessage, act_alert);
    await this.clickElement(this.alertMessageclose);//alert msg close
  }
  async enterthemorethenpickqty() {
    getvalue = await this.getText(this.getgridvalue);
    let qty = "1000";
    await this.sendKeys(this.pickqty, qty);


  }
  async withoutpickedqtytosave(act_alert) {
    await this.clickElement(this.savethepick);
    let expMessage = await this.getText(this.errorMessageText);
    expMessage = expMessage.trim();
    console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
    await this.toBeEqual(expMessage, act_alert);
    await this.clickElement(this.alertMessageclose);//alert msg close

  }
  async clickonbackoption() {
    await this.clickElement(this.backoption);
  }
  async clickonpickpalletoption() {
    await this.clickElement(this.pickpalletoption);
  }
  async scanthelabel() {
    console.log(getvalue);
    await this.sendKeys(this.scantpalletlabel, getvalue);

  }
  async clickonpickpalletsearch() {
    await this.clickElement(this.picksearch);
  }
  async pickpalletsave(act_alert) {
    await this.clickElement(this.picktosave);
    await this.clickElement(this.picktosave);
    let expMessage = await this.getText(this.alertMessageText);
    expMessage = expMessage.trim();
    console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
    await this.toBeEqual(expMessage, act_alert);
    await this.clickElement(this.alertMessageclose);

  }
  //scenario 3
  async clickondeliverydetails() {
    await this.clickElement(this.deliverydetails);
  }
  async Enterthelorryreceiptno() {
    let truckno = "TN31BA12024";
    await this.sendKeys(this.lorryreceipt, truckno);

  }
  async clickonclosedelivery(act_alert) {
    await this.clickElement(this.closedelivery);
    await this.clickElement(this.cnfirmoption);
    let expMessage = await this.getText(this.errorMessageText);
    expMessage = expMessage.trim();
    console.log('The exp message is -' + expMessage + '. and act message -' + act_alert + '.');
    await this.toBeEqual(expMessage, act_alert);
    //await this.waitForSeconds(this.page,2000); 
    await this.clickElement(this.alertMessageclose);//alert msg close
  }
}