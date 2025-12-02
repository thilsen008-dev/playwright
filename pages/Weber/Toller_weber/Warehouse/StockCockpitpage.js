import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { QueryWarehouseModule } from '../Warehouse/Query_Warehousepage';
const { test, expect } = require('@playwright/test');
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new QueryWarehouseModule();

export class TollerStockCockpit extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.moreinfoSearchBtn = page.locator("//a[@id='filtersearch']");
        this.clearBtn = page.locator("//button[@id='clear']");
        this.moreInfoClearBtn = page.locator("//a[@id='kt_quick_filter_close']");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.palletLabelIpf = page.locator("//*[@id='palletlabel']//*[@role='searchbox']");
        this.palletIdIpf = page.locator("//*[@id='palletid']//*[@role='searchbox']");
        this.productInfoIpf = page.locator("//*[@id='product']//*[@role='searchbox']");
        this.groupTypeDrpDwn = page.locator("//p-dropdown[@id='searchtype']//div[@class='p-dropdown p-component']");
        this.palletBasedGrp = page.locator("//li[@aria-label='Pallet Based']");
        this.materialBasedGrp = page.locator("//li[@aria-label='Material Based']");
        this.moreInfoBtn = page.locator("//span[@translate='More Info']");
        this.noRecordsFound = page.locator("(//tr[@class='ng-star-inserted']//td)[1]");
        this.statusValue = page.locator("//tbody/tr[1]/td[6]/div[1]/span[1]");
        this.prodFromDateBtn = page.locator("//button[@id='button-fromdate']");
        this.prodToDateBtn = page.locator("//button[@id='button-todate']");
        this.expiryDateBtn = page.locator("//button[@id='button-expirydate']");
        this.previousMonthBtn = page.locator("//button[@title='Previous month']");
        this.nextMonthBtn = page.locator("//button[@title='Next month']");
        this.firstDate = page.locator("//div[@class='btn-light ng-star-inserted'][normalize-space()='1']");
        this.statusDrpDwn = page.locator("//p-dropdown[@id='status']//div[@class='p-dropdown p-component']");
        this.blockedStatus = page.locator("//span[normalize-space()='Blocked']");
        this.availableStatus = page.locator("//span[normalize-space()='Available']");
        this.matTypeDrpDwn = page.locator("//p-dropdown[@id='mattype']//div[@class='p-dropdown p-component']");
        this.selectFgType = page.locator("//span[normalize-space()='ZMFG']");
        this.batchIpf = page.locator("//*[@id='batch']//*[@role='searchbox]");
        this.binDrpDwn = page.locator("//p-dropdown[@id='bin']//div[@class='p-dropdown p-component']");
        this.firstOptionValue = page.locator("(//li[@role='option'])[1]");
        this.sapLocationDrpDwn = page.locator("//p-dropdown[@id='saplocation']//div[@class='p-dropdown p-component']");
        this.rmSAPLocationValue = page.locator("//span[normalize-space()='Raw Materials']");
        this.UOMdrpDwn = page.locator("//p-dropdown[@id='uom']//div[@class='p-dropdown p-component']");
        this.zeroEntriesLabel = page.locator("//span[@class='p-paginator-current ng-star-inserted']");
    }
    async clickonSearch() {
        await this.clickElement(this.searchBtn);

    }
    async searchMoreFilter() {
        await this.clickElement(this.moreinfoSearchBtn);
    }
    async clickonClear() {
        await this.clickElement(this.clearBtn);
    }

    async clickonMoreinfoBtn() {
        await this.clickElement(this.moreInfoBtn);
    }
    async enterPalletLabel(Status, dbName) {
        await this.page.waitForTimeout(1000);
        let label = await query.getdifferentStatuslabel(Status, dbName);
        console.log('pallet label:', label);
        await this.sendKeys(this.palletLabelIpf, label);
    }
    async enterInvalPalletLabel(Value) {
        await this.sendKeys(this.palletLabelIpf, Value);
    }
    async enterPallet() {
        await this.page.waitForTimeout(1000);
        await this.sendKeys(this.palletIdIpf, 'PWADPALLETFG');
    }
    async enterInvalPallet(Value) {
        await this.sendKeys(this.palletIdIpf, Value);
    }
    async enterProduct(product) {
        await this.page.waitForTimeout(1000);
        await this.sendKeys(this.productInfoIpf, product);
    }
    async enterInvalProduct(Value) {
        await this.sendKeys(this.productInfoIpf, Value);
    }
    async assertNoRecords() {
        await this.page.waitForTimeout(1500);
        await this.zeroEntriesLabel.waitFor({ state: 'visible' });
        let Validation = await this.getText(this.zeroEntriesLabel);
        console.log("Records", Validation);
        expect(Validation.trim()).toBe("Showing 0 to 0 of 0 entries");
    }

    // async assertNoRecords() {
    //     const noRecordsSelector = "(//tr[@class='ng-star-inserted']//td//span)[1]";
    //     const noRecordsElement = await this.page.waitForSelector(noRecordsSelector, { state: 'visible' });
    //     await this.page.waitForFunction(el => !el.disabled, noRecordsElement);
    //     const validation = await this.getText(noRecordsElement);
    //     console.log("Records:", validation);
    //     expect(validation.trim()).toBe("No Records Found");
    // }


    async assertStatus(Available) {
        let labelStatus = await this.getText(this.statusValue);
        expect(labelStatus.trim()).toBe(Available);
    }

    //More info
    async selectProdFromDate() {
        await this.clickElement(this.prodFromDateBtn);
        await this.clickElement(this.previousMonthBtn, 4);
        await this.clickElement(this.firstDate);

    }
    async selectProdToDate() {
        await this.clickElement(this.prodToDateBtn);
        await this.clickElement(this.nextMonthBtn, 4);
        await this.clickElement(this.firstDate);

    }
    async selectExpirtDate() {
        await this.clickElement(this.expiryDateBtn);
        await this.clickElement(this.nextMonthBtn, 4);
        await this.clickElement(this.firstDate);
    }
    async selectAvailableStatus() {
        await this.clickElement(this.statusDrpDwn);
        await this.clickElement(this.availableStatus);
    }
    async selectBlockedStatus() {
        await this.clickElement(this.statusDrpDwn);
        await this.clickElement(this.blockedStatus);
    }
    async selectFGMaterialType() {
        await this.clickElement(this.matTypeDrpDwn);
        await this.clickElement(this.selectFgType);
    }
    async enterBatch(value) {
        await this.sendKeys(this.batchIpf, value);
    }
    async selectBin() {
        await this.clickElement(this.binDrpDwn);
        await this.clickElement(this.firstOptionValue);
    }
    async selectSAPLocation() {
        await this.clickElement(this.sapLocationDrpDwn);
        await this.clickElement(this.firstOptionValue);
    }
    async selectUOM() {
        await this.clickElement(this.UOMdrpDwn);
        await this.clickElement(this.firstOptionValue);
    }

    async clearMoreFilter() {
        await this.clickElement(this.moreInfoClearBtn);
    }
    async selectGrpType(Value) {
        if (Value == "Pallet Based") {
            await this.clickElement(this.groupTypeDrpDwn);
            await this.clickElement(this.palletBasedGrp)
        } else {
            await this.clickElement(this.groupTypeDrpDwn);
            await this.clickElement(this.materialBasedGrp);
        }
    }
}