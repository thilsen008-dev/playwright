/**@author: Senthil**/

import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';

var general, assert;
let query = new Querystockdecrease();

export class PalletStatusChange extends GeneralMethod {
    constructor(page) {
        super();

        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        // error msg

        this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        //this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Page elements
        this.palletIdRadiBtn = page.locator("//label[@for='palletid']//span[@translate='WAREHOUSE.LABEL.PALLETID'][normalize-space()='Pallet ID']");
        this.palletLabelBtn = page.locator("//span[@translate='WAREHOUSE.LABEL.PALLETLABLE']");
        this.palletIpf = page.locator("//input[@id='autocomplete']");
        this.palletidIpf = page.locator("");
        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger ng-star-inserted']");
        this.availableStatus = page.locator("(//label[normalize-space()='Available'])[1]");
        this.blockedStatus = page.locator("(//label[normalize-space()='Blocked'])[1]");
        //this.palletStatusSubmitBtn = page.locator("//span[@translate='WAREHOUSE.CONTROL.SUBMIT']");
        this.palletStatusSubmitBtn = page.locator("//button[@class='btn btn-primary font-weight-bold']");
        //span[@translate='WAREHOUSE.CONTROL.SUBMIT']
        this.reasonDrpDwn = page.locator("//div[@class='p-dropdown p-component p-dropdown-clearable']");
        this.reasonvalueOthers = page.locator("//li[@aria-label='Others']");
        this.successMsgText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.quantityIpf=page.locator("//input[@id='binDescription']");

    }


    async enterpalletinput() {
        await this.clickElement(this.palletLabelBtn);
        let check = await query.getdbpalletvalue();
        await this.sendKeys(this.palletIpf, check.label);
    }

    async enterpalletidinput() {
        await this.clickElement(this.palletIdRadiBtn);
        // let check = await query.getdbrecentpalletid();
        // console.log("returned pallet id:", check);
        await this.sendKeys(this.palletIpf, "PCHNP0009");
    }

    async clickonSearch() {

        await this.clickElement(this.searchBtn);
    }

    async changeTheStatus() {
        let check = await query.getdbpalletvalue();
        console.log(check.status);

        if (check.status == "A") {
            await this.clickElement(this.blockedStatus);
        }
        else {
            await this.clickElement(this.availableStatus);
        }
    }

    async clickonsubmit() {
        await this.clickElement(this.palletStatusSubmitBtn);
    }

    async selectReason() {
        await this.clickElement(this.reasonDrpDwn);
        await this.clickElement(this.reasonvalueOthers);
    }

    async verifySuccessMessage(act_alert, alert_type) {

        await general.alertCapture(act_alert, alert_type, this.alertMessageText, this.errorMessageText, this.alertMessageclose);
    }

    async clickonAvailable() {
        await this.clickElement(this.availableStatus);
    }
    async clickonBlocked() {
        await this.clickElement(this.blockedStatus);
    }
    async closeErrMsgPopup() {
        await this.clickElement(this.alertMessageclose);
    }

    async changePalletStatusWhenPalletid() {
        await this.clickElement(this.blockedStatus);
        await this.clickElement(this.reasonDrpDwn);
        await this.clickElement(this.reasonvalueOthers);
        await this.clickElement(this.palletStatusSubmitBtn);
        let alertmsg = "Success!"
        let errorMessage = await this.getText(this.successMsgText);
        console.log(" Success!");

        if (errorMessage == alertmsg) {
            console.log("Pallet saved successfully");
            await this.clickElement(this.alertMessageclose);
        }
        else {
            await this.clickElement(this.alertMessageclose);
            await this.clickElement(this.availableStatus);
            
            await this.clickElement(this.palletStatusSubmitBtn);
            await this.clickElement(this.alertMessageclose);
        }

    }

    async enterAvailablelabel() {
        await this.clickElement(this.palletLabelBtn);
        let availableLabel = await query.getavailableLabel();
        await this.sendKeys(this.palletIpf,availableLabel);

    }

    async enterSplitQuantity(value){
        await this.sendKeys(this.quantityIpf,value)
    }



}