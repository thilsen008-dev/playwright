import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new Querystockdecrease();

export class BinwiseStock extends GeneralMethod {

    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);


        // error msg
        this.alertMessageText = page.locator("//em[@class='fa-regular fa-circle-check text-info']//following::span"); //Dynamic message
        // this.alertMessageText = page.locator("//div[contains(@class, 'd-flex justify-content-center')]//following::h5");
        this.errorMessageText = page.locator("//h5[@class='text-danger ng-star-inserted']//following::p");
        this.alertMessageclose = page.locator("//div[@type='button']");

        //Binwise Stock
        this.binLocationIpf = page.locator("//input[@id='autocomplete']");
        this.searchBtn = page.locator("//button[@type='submit']");
        this.clearBtn = page.locator("//button[@class='btn btn-outline-danger']");
        this.firstSuggestion=page.locator("(//li[@role='option'])[1]");

    }
    async enterBin(value){
        await this.sendKeys(this.binLocationIpf,value);
    }
    async clickonSearch(){
        await this.clickElement(this.searchBtn);
    }
    async clickonClear(){
        await this.clickElement(this.clearBtn);
    }
    async selectFirstValue(){
        await this.clickElement(this.firstSuggestion);
    }

    async readAlltheDataInGrid() {

        const gridSelector = "//tbody/tr";
        await this.page.waitForSelector(gridSelector);
        const rows = await this.page.$$(`${gridSelector}`);
        let gridData = [];
        for (let row of rows) {
            // Extract all the cells in the row (assuming each cell is a <td>)
            const cells = await row.$$eval('td', (cells) => {
                return cells.map(cell => cell.innerText.trim());  // Get text content of each cell
            });
            // Skip empty rows (if any)
            if (cells.length > 0) {
                gridData.push(cells);  // Add row data to the gridData array
            }
        }

        // Log the grid data (or you can use it in assertions or further processing)
        console.log(gridData);

    }
}