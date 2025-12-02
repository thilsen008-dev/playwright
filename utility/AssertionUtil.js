import { expect } from '@playwright/test';

let assertpage;
export class AssertionUtil {

	constructor(page) {
		assertpage = page;
	}
	/* 1
	 * This method is used to assert the element is checked;
	 * Input = element;
	 */
	async toHaveChecked(element) {
		await expect(element, "Error occured in Assert-ToHaveChecked.").toBeChecked();
	}
	/* 2
	* This method is used to assert the element is Disabled;
	* Input = element;
	*/
	async toBeDisabled(element) {
		await expect(element, "Error occured in Assert-ToBeDisabled.").toBeDisabled();
	}
	/* 3
	* This method is used to assert the element is Editable;
	* Input = element;
	*/
	async toBeEditatble(element) {
		await expect(element, "Error occured in Assert-ToBeEditatble.").toBeEditable();
	}
	/* 4
	* This method is used to assert the element is Empty;
	* Input = element;
	*/
	async toBeEmpty(element) {
		await expect(element, "Error occured in Assert-ToBeEmpty.").toBeEmpty();
	}
	/* 5
	* This method is used to assert the element is Enable;
	* Input = element;
	*/
	async toBeEnabled(element) {
		await expect(element, "Error occured in Assert-ToBeEnabled.").toBeEnabled();
	}
	/* 6
	* This method is used to assert the element is Focused;
	* Input = element;
	*/
	async toBeFocused(element) {
		await expect(element, "Error occured in Assert-ToBeFocused").toBeFocused();
	}
	/* 7
	* This method is used to assert the element is Hidden;
	* Input = element;
	*/
	async toBeHidden(element) {
		await expect(element, "Error occured in Assert-ToBeHidden").toBeHidden();
	}
	/* 8
	* This method is used to assert the element is ViewPort;
	* Input = element;
	*/
	async toBeInViewport(element) {
		await expect(element, "Error occured in Assert-ToBeInViewport").toBeInViewport();
	}
	/* 9
	* This method is used to assert the element is Visible;
	* Input = element;
	*/
	async toBeVisible(element) {
		
		await expect(element, "Error occured in Assert-ToBeVisible").toBeVisible();
	}
	/* 10
	* This method is used to assert the element is containing the given text;
	* Input = element,expected text;
	*/
	async toContainText(element, text) {
		await expect(element, "Error occured in Assert-ToContainText").toContainText(text)
	}
	/* 11
	* This method is used to assert the points to an element with given attribute;
	* Input = element,attribute name, value;
	*/
	async toHaveAttribute(element, name, text) {
		await expect(element, "Error occured in Assert-ToHaveAttribute").toHaveAttribute(name, text)
	}

	/* 12
	* This method is used to assert the element have given class;
	* Input = element, class name;
	*/
	async toHaveClass(element, text) {
		await expect(element, "Error occured in Assert-ToHaveClass").toHaveClass(text)
	}
	/* 13
	* This method is used to assert the element to an exact number of DOM nodes;
	* Input = element, count number;
	*/
	async toHaveCount(element, text) {
		await expect(element, "Error occured in Assert-ToHaveCount").toHaveCount(text)
	}
	/* 14
	* This method is used to assert the element with the given computed CSS style;
	* Input = = element,CSS style, value;
	*/
	async toHaveCSS(element, name, text) {
		await expect(element, "Error occured in Assert-ToHaveCSS").toHaveCSS(name, text)
	}
	/* 15
	* This method is used to assert the element to an exact number of DOM nodes;
	* Input = element, id;
	*/
	async toHaveId(element, text) {
		await expect(element, "Error occured in Assert-ToHaveId").toHaveId(text)
	}
	/* 16
	* This method is used to assert the element with the given Javascript style;
	* Input = = element,JS name, value;
	*/
	async toHaveJSProperty(element, name, text) {
		await expect(element, '"Error occured in Assert-ToHaveJSProperty').toHaveJSProperty(name, text)

	}
	/* 17
	* This function will wait until two consecutive locator screenshots yield the same result, 
	  and then compare the last screenshot with the expectation.;
	* Input = = element, image.png;
	* Note that screenshot assertions only work with Playwright test runner.
	*/
	async toHaveScreenshot(element, text) {
		await expect(element, "Error occured in Assert-ToHaveScreenshot").toHaveScreenshot(text)
	}
	/* 18
	* This method is used to assert the element is have the given text;
	* Input = element,expected text;
	*/
	async toHaveText(element, text) {
		await expect(element, 'Error occured in Assert-ToHaveText').toHaveText(text);
	}
	/* 19
	* This method is used to assert the element should have the given input value;
	* Input = element,expected text;
	* Note : You can use regular expressions for the value as well
	*/
	async toHaveValue(element, text) {
		await expect(element, "Error occured in Assert-ToHaveValue").toHaveValue(text);
	}
	/* 20
	* This method is used to assert the specified values are selected in the element;
	* Input = element, values of the dropdown, specific value to be assert ;
	* Note : You can use regular expressions for the value as well
	* Sample : await locator.selectOption(["R", "G"]); await expect(element).toHaveValues([/R/, /G/]);
	*/
	async toHaveValues(element, data, text) {
		await element.selectOption(data);
		await expect(element, "Error occured in Assert-ToHaveValues").toHaveValues(text);
	}
	/* 21
	* This function will wait until two consecutive page screenshots yield the same result, 
	  and then compare the last screenshot with the expectation.;
	* Input = = page, image.png;
	* Note that screenshot assertions only work with Playwright test runner.
	*/
	async toHavePageScreenshot(page, text) {
		await expect(page, "Error occured in Assert-ToHavePageScreenshot").toHaveScreenshot(text)
	}
	/* 22
	* This method is used to assert the page having the given title;
	* Input = page,expected title;
	*/
	async toHaveTitle(page, text) {
		await expect(page, 'Error occured in Assert-toHaveTitle.').toHaveTitle(text);
	}
	/* 23
	* This method is used to assert the page having the given URL;
	* Input = page,expected title;
	*/
	async toHaveURL(page, text) {
		await expect(page, "Error occured in Assert-ToHaveURL").toHaveURL(text);
	}
	/* 24
	* This method is used to assert the API Response is OK;
	* Input = response;
	*/
	async toBeOK(response) {
		await expect(response, "Error occured in Assert-ToBeOK").toBeOK();
	}
	/* 25
	* This method is used to assert the API Response is not OK;
	* Input = response;
	*/
	async toBeNotOK(response) {
		await expect(response, "Error occured in Assert-ToBeNotOK").not.toBeOK();
	}
	/*
 * This method is used to assert the two strings are equal;
 * @param {*} expData Expected Data
 * @param {*} actData Actual Data
 */
	async toBeEqual(expData, actData) {
		await expect(expData, 'Error occurred in Assert-toBeEqual').toBe(actData);
	  }
	  async toBeEquals(expData,actData){
		await expect(expData, 'Error occurred in Assert-toBeEqual').toStrictEqual(actData);
	  }
	  /*
	 * This method is used to assert the two strings are not equal;
	 * @param {*} expData Expected Data
	 * @param {*} actData Actual Data
	 */
	  async notToBeEqual(expData, actData) {
		await expect(expData, 'Error occurred in Assert-toBeEqual').not.toBe(actData);
	  }
	
}