import { defineConfig } from '@playwright/test';
const { ExcelData } = require('../../utility/ExcelUtil');
const { GeneralMethod } = require('../../utility/GeneralUtil');
const { execSync } = require('child_process');

let excel = new ExcelData();
let general = new GeneralMethod();


async function globalTeardown(defineConfig) {
    execSync('allure generate allure-results -o allure-report --clean');
    // execSync('npx allure generate --clean --single-file');
    await general.filemove();
    console.log('The Allure Report is Cleaned');
    // excel.zipFileReport('./playwright-report/index.html','./playwright-report');
    console.log('Global Tear is Activated')
    ////npx allure generate --clean --single-file
}
export default globalTeardown;
