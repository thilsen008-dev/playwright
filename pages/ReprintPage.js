const { GeneralMethod } = require('../utility/GeneralUtil');
const { LamaMethod } = require('./LamaMethod');
const { QueryPage } = require('./QueryPage');
let message, label, result, value;
let lama = new LamaMethod();
let query = new QueryPage();

class ReprintPage extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        //Locators for Reprint
		this.reprintlabelTextBox = page.locator('#txtRackLabel');//Search the rack/label
		this.reprintGoButton = page.getByRole('button', { name: 'GO ' }); // click on Go
		this.reprintyesbtn = page.locator('#btnYes'); //Click on confirmation
		this.reprintlabel = page.locator('#lblLabelNo');
    }
/*check the invalid scenario */
    async checkWithoutLabelorRackReprint() {
		await this.clickElement(this.reprintGoButton);
		message = await lama.assertNotifyAlertMessage(this.page, 'Please Enter Rack ID / Label No');
	}
/*check the valid scenario and data get from Database */
	async checkTheLabelReprint(label) {
		//label = await query.getAvailableLabel();
		await this.sendKeys(this.reprintlabelTextBox, 'S'+label);
		await this.clickElement(this.reprintGoButton);
		await this.clickElement(this.reprintyesbtn);
		message = await lama.assertNotifyAlertMessage(this.page, 'Reprinted Successfully');
		await this.toHaveText(this.page.locator('#lblLabelNo'),label);

		//result = await query.getresultinDB(label);
		//value = JSON.parse(result);
		//console.log(value);
	}
}
module.exports = { ReprintPage }