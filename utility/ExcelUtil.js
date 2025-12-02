var xlsx = require('xlsx');
const archiver = require('archiver');//package install using command 'npm install archiver'
const fs = require("fs");
const Fs = require('fs-extra');//package install using command 'npm install playwright fs-extra'
export class ExcelData {

    /* 
    * This method is used to read the particular data from the Excel;
    * Input =Sheet Number , Row Number , Description;
    */
    readData(sheetNumber, dataLine, dataDescription) {
        var data;
        try {
            var workbook = xlsx.readFile("resources/Data.xlsx");
            let dataset = [];
            const sheets = workbook.SheetNames;
            for (let i = 0; i < sheets.length; i++) {
                const temp = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[sheetNumber]]);
                temp.forEach((res) => {
                    dataset.push(res);
                });
            }
            data = dataset[dataLine][dataDescription];
        }
        catch (error) {
            console.log("Error occured while read the data.The Error Message is " + error.message);
        }
        return data;
    }
    /* 
    * This method is used to write the particular data in the Excel;
    * Input =Sheet Number , Data;
    */
    writeData(sheetNumber,data) {
		try {
			const workbook = xlsx.readFile('resources/Data.xlsx');// Load the existing Excel file		
			const sheet = workbook.Sheets[sheetNumber];// Choose the sheet where you want to write the value			
			sheet[data] = { t: 's', v: valueToWrite };// Update the cell with the new value		
			xlsx.writeFile(workbook, 'resources/Data.xlsx');// Save the updated workbook back to the file

		}
		catch (error) {
			console.log("Error occured while write the data.The Error Message is " + error.message);
		}
	}
    /* 
    * This method is used to get the row count in the Excel;
    * Input =Sheet Number , Row Number , Description;
    */
    getRowcount() {
        let count = [];
		try {
			var workbook = xlsx.readFile('resources/Data.xlsx');
			var sheet_name_list = workbook.SheetNames;
			for (var sheetIndex = 0; sheetIndex < sheet_name_list.length; sheetIndex++) {
				var worksheet = workbook.Sheets[sheet_name_list[sheetIndex]];
				var range = xlsx.utils.decode_range(worksheet['!ref']);
				var num_rows = range.e.r - range.s.r + 1;
				count.push({
					data_count: num_rows
				});
				console.log(range);
				console.log(num_rows);
			}	
		}
		catch (error) {
            console.log("Error occured while count the row of the excel.The Error Message is " + error.message);
		}
        return count;
	}
     /* 
    * This method is used to get the column count in the Excel;
    * Input =Sheet Number , Row Number , Description;
    */
    getColumnCount() {
        let count = [];
		try {
			var workbook = xlsx.readFile('resources/Data.xlsx');
			var sheet_name_list = workbook.SheetNames;
			for (var sheetIndex = 0; sheetIndex < sheet_name_list.length; sheetIndex++) {
				var worksheet = workbook.Sheets[sheet_name_list[sheetIndex]];
				var range = xlsx.utils.decode_range(worksheet['!ref']);
				var num_columns = range.e.c - range.s.c + 1;
				count.push({
					data_count: num_columns
				});
				console.log(num_columns);
			}
		}
		catch (error) {
            console.log("Error occured while count the column of the excel.The Error Message is " + error.message);
		}
        return count;
	}

/* 
    * This method is used to Zip the particular file;
    * Input = report file path, save the zip file path;
    */
	zipFileReport(reportDirectory, zipFilePath){

		// Create a writable stream for the zip file
		const output = fs.createWriteStream(zipFilePath);

		// Create a new archiver instance
		const archive = archiver('zip', {
			zlib: { level: 9 } // Set compression level
		});

		// Pipe the output stream to the zip file
		archive.pipe(output);

		// Append the contents of the report directory to the archive
		archive.directory(reportDirectory, false);

		// Finalize the archive and close the output stream
		archive.finalize();

		// Event listener for when the zip process is finished
		output.on('close', () => {
			console.log('Allure report zipped successfully.');
		});

		// Event listener for error handling
		archive.on('error', (err) => {
			console.error('Failed to zip the Allure report:', err);
		});

	}
/* 
    * This method is used to get the all the from the entier sheet;
    */
	getdata() {
		var workbook = xlsx.readFile('resources/Data.xlsx');
		var worksheet = workbook.Sheets[workbook.SheetNames[0]];

		for (let cell in worksheet) {
			const value = worksheet[cell].v;
			if (value) {
				console.log(value);
			}
		}

	}
/* 
    * This method is used to get the get poarticuler value;
	* Input = particular cell number or address;
    */
	findDataCol(address_of_cell) {
		try {
			var workbook = xlsx.readFile('resources/Data.xlsx');
			var first_sheet_name = workbook.SheetNames[0];
			// var address_of_cell = 'C4';
			var worksheet = workbook.Sheets[first_sheet_name];
			var desired_cell = worksheet[address_of_cell];
			var desired_value = (desired_cell ? desired_cell.v : undefined);
			console.log(desired_value);

		}
		catch (err) {
			console.log("Find Row Data is NotWorking" + err.Message);
		}

	}
/* 
    * This method is used to get the get poarticuler column value;
	* Input = particular column name;
    */
	getcolumnvalues(SearachcolName) {
		var workbook = xlsx.readFile('resources/Data.xlsx');
		const worksheet = workbook.Sheets[workbook.SheetNames[0]];
		const columnA = [];
		for (let z in worksheet) {
			if (z.toString()[0] === SearachcolName) {
				columnA.push(worksheet[z].v);
			}
		}
		console.log(columnA);
	}
/* 
    * This method is used to get the get poarticuler column value;
	* Input = source file path, copy file path;
    */
	copyExcelfile(sourceFilePath, destinationFilePath) {
		Fs.copy(sourceFilePath, destinationFilePath);
	}

	/* 
    * This method is used to update the poarticuler column value;
	* Input = sheet name, Cell address, update value;
    */
	Updatecellvalue(sheetname, cellAdd, NewValue) {
		const workbook = xlsx.readFile('resources/Data.xlsx');
		const sheetName = sheetname;
		const cellAddress = cellAdd;
		const cellValue = workbook.Sheets[sheetName][cellAddress].v;
		workbook.Sheets[sheetName][cellAddress].v = NewValue;
		xlsx.writeFile(workbook, 'resources/Data.xlsx');
	}

	/* 
    * This method is used to put the data in particular excel;
    */
	Putdata() {
		const workbook = xlsx.readFile('resources/Data.xlsx', { cellDates: true });
		const sheetName = 'Sheet13';
		const lastRow = workbook.Sheets[sheetName].LastRow;
		const newRow = workbook.Sheets[sheetName].createRow(lastRow + 1);
		newRow.cells[0].value = 'New data';
		xlsx.writeFile(workbook, 'resources/Data.xlsx');
	}
/* 
    * This method is used to close the file;
	* Input = file path;
    */
	CloseExcelsheet(filePath) {
		const fd = fs.openSync(filePath, "r+");

		fs.closeSync(fd);
	}

}
