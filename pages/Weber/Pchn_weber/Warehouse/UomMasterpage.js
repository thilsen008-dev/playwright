import { ExcelData } from '../../../../utility/ExcelUtil';
import { GeneralMethod } from '../../../../utility/GeneralUtil';
import { AssertionUtil } from '../../../../utility/AssertionUtil';
import { Querystockdecrease } from '../Warehouse/Query_warehousepage';
const { expect } = require('@playwright/test');
import { Status } from 'allure-js-commons';
import { PageFactoryManager } from '../../../PageFactoryManager';

var general, assert;
let query = new Querystockdecrease();

export class UomMaster extends GeneralMethod {
    constructor(page) {
        super();
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        this.searchBtn = page.locator("//button[normalize-space()='Search']");
        this.searchBtn = page.locator("//span[@translate='Clear']");
        this.searchAllRecordsIpf = page.locator("//input[@placeholder='Search all Records']");
        this.firstMaterial = page.locator("//tbody/tr[1]/td[1]");


    }
    async searchmaterial(value) {
        await this.sendKeys(this.searchAllRecordsIpf, value);

    }

    async compareTheResults() {
        var result = await this.getText(this.firstMaterial);
        expect(result).toBe("WP08004610522");
    }

    async readAlltheDataInGrid() {

        await this.page.waitForTimeout(2000);

        const gridSelector = "tbody tr";
        await this.page.waitForSelector(gridSelector);

        // Locate all the rows in the grid
        const rows = await this.page.$$(`${gridSelector}`);
        let gridData = [];

        // Iterate over each row and extract the cell data
        for (let row of rows) {
            // Extract all the cells (assuming <td> cells)
            const cells = await row.$$eval('td', (cells) => {
                return cells.map(cell => cell.innerText.trim());  // Get text content of each cell
            });

            // Skip empty rows and rows with 'No Records Found'
            if (cells.length > 0 && cells.some(cell => cell !== "") && !cells.includes('No Records Found')) {
                gridData.push(cells);  // Add row data to gridData if non-empty and doesn't contain 'No Records Found'
            }
        }


        console.log(gridData);

        return gridData;
    }



    async readFirstRowInGrid() {

        await this.page.waitForTimeout(1000);

        const gridSelector = "tbody tr";
        await this.page.waitForSelector(gridSelector);

        // Locate all the rows in the grid
        const rows = await this.page.$$(`${gridSelector}`);
        let gridData = [];

        // Extract the first row data only
        if (rows.length > 0) {
            const firstRow = rows[0]; // Get the first row (index 0)

            // Extract all the cells (assuming <td> cells)
            const cells = await firstRow.$$eval('td', (cells) => {
                return cells.map(cell => cell.innerText.trim());  // Get text content of each cell
            });

            // Skip empty rows and rows with 'No Records Found'
            if (cells.length > 0 && cells.some(cell => cell !== "") && !cells.includes('No Records Found')) {
                gridData.push(cells);  // Add first row data to gridData if non-empty
                console.log(gridData[0]);
            }


            console.log('First row data:', gridData);
            const expectedFirstRow = ['WP08002150522', 'weberad catalyser - 0.750 kg', '1', 'KGM', '1', 'KGM'];
            expect(gridData[0]).toEqual(expectedFirstRow);

            console.log('First row data assertion passed.');
        } else {
            console.log('No rows found in the grid.');
        }

        return gridData;
    }



}