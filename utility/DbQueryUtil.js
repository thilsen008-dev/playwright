var pg = require('pg');

var PropertiesReader = require('properties-reader');
var properties = PropertiesReader('config.properties');

 let client; let tollerclient;let qlPlClient;let pchnClient;
export class DbQuery {
	
	 tollerDBConfig={
		host: '10.81.82.56',
		port: 5432,
		database: 'q_weberwmstroller_mgmt',
		user: 'q_weberwmstroller_mgmt',
		password: 'k93qHAVvue15',
 		connectionTimeoutMillis: 150000,
		max:95,
		min:0,
		evict:10000

	}
	pchnDBConfig={
		host: '10.81.82.56',port: 5432,database: 'q_weberwms_mgmt',user: 'q_weberwms_mgmt',password: 'BfKkEgzWLQRcMQJTU8nZ',connectionTimeoutMillis: 150000
	}
	

	// constructor() {
	// 	//Toller DB details
	// 	console.log("db connected enterance");
	// 	 tollerclient = new pg.Client({
	// 		host: '10.81.82.56',
	// 		port: 5432,
	// 		database: 'q_weberwmstroller_mgmt',
	// 		user: 'q_weberwmstroller_mgmt',
	// 		password: 'k93qHAVvue15',
	// 		connectionTimeoutMillis: 150000,
	// 		max:95,
	// 		min:0,
	// 		evict:10000  

	// 	})
	// 	 //Boards Db details
	// 	 qlPlClient=new pg.Client({
	// 	 	host: '10.81.82.56',port: 5432,database: 'q_I1P1',user: 'q_I1P1',password: 'TSByrOLYnYWhenaLBUTHmeSchi',connectionTimeoutMillis: 150000
	//     })
	// 	// //weber PCHN cheenai palntDB details
	// 	 pchnClient=new pg.Client({
	// 	 	host: '10.81.82.56',port: 5432,database: 'q_weberwms_mgmt',user: 'q_weberwms_mgmt',password: 'BfKkEgzWLQRcMQJTU8nZ',connectionTimeoutMillis: 150000
	//     })
	// 	 tollerclient.connect();
	// 	 qlPlClient.connect();
	// 	 pchnClient.connect();
	// }
/**
Get the entire row of data from Database
Input : passing the SQL Query 
Output : return the entire row of data 
   /** Get the entire row of data from Database*
 * @param {string} query
 * @param {string} dbName
 * @return {*}
 */
	async selectTableRow(query) {
		client = await this.selectDbDomain(dbName);
		let response;
		try {
			response = await client.query(query);
		}
		catch (error) {
			response = { "": "" };
			console.log('Error occurs while retrive the Data. The Error message is ' + await error.message);
		}
		return JSON.stringify(response.rows);
	}
/**
Get the specific column data from Database
Input : passing the SQL Query and column Name
Output : return the data from entered Column 

 */
	async selectTableColumn(query,colName,dbName) {
        //--vj
		switch(dbName){
			case 'q_weberwms_mgmt':
				const client = new pg.Client(this.pchnDBConfig);
				try {
				  await client.connect();
				  const result = await client.query(query);
				 var data = result.rows[0][colName];
				  console.log("The data is " + data);
				  console.log("select the table column value printed");
				} catch (error) {
				  console.error("Error in connection/executing query:", error);
				} finally {
				  await client.end().catch((error) => {
					console.error("Error ending client connection:", error);
					
				  });
				
				}
				//return data;
				break;	
				case 'q_weberwmstroller_mgmt':
					const client1 = new pg.Client(this.tollerDBConfig);
				try {
				  await client1.connect();
				  const result = await client1.query(query);
				 var data = result.rows[0][colName];
				  console.log("The data is " + data);
				  console.log("select the table column value printed");
				} catch (error) {
				  console.error("Error in connection/executing query:", error);
				} finally {
				  await client1.end().catch((error) => {
					console.error("Error ending client connection:", error);
					
				  });
				//  return data1;
				}
			break;
		}
		return data;
	}
	async selectTableColumntwo(query,colName,dbName)	{
		switch(dbName){
			case 'q_weberwms_mgmt':
				const client = new pg.Client(this.pchnDBConfig);
				try {
				  await client.connect();
				  const result = await client.query(query);
				 var data = result.rows[1][colName];
				  console.log("The data is " + data);
				  console.log("select the table column value printed");
				} catch (error) {
				  console.error("Error in connection/executing query:", error);
				} finally {
				  await client.end().catch((error) => {
					console.error("Error ending client connection:", error);
					
				  });
				
				}
				break;	
				case 'q_weberwmstroller_mgmt':
					const client1 = new pg.Client(this.tollerDBConfig);
				try {
				  await client1.connect();
				  const result = await client1.query(query);
				 var data = result.rows[1][colName];
				  console.log("The data is " + data);
				  console.log("select the table column value printed");
				} catch (error) {
				  console.error("Error in connection/executing query:", error);
				} finally {
				  await client1.end().catch((error) => {
					console.error("Error ending client connection:", error);
					
				  });
				}
			break;
		}
		return data;
	}
	//v
       /*   //old script
		client = await this.selectDbDomain(dbName);
		console.log("select the table column entered");
		let response, data;
		try {
			
			//response=await tollerclient.query(query);
			response = await client.query(query);
			data = response.rows[0][colName];
			console.log("The data is " + data);
			console.log("select the table column value printed");
			
		}
		catch (error) {
			console.log('Error occurs while retrive the Data. The Error message is ' + await error.message);
			//pchnClient.end();
		   // tollerclient.end();
		}
		// finally{
		// 	pchnClient.end();
		//     tollerclient.end();
	    // }
		return data;
		
	}*/ 
	
  /** Get the connection based on the given domain*
 * @param {string} dbName
 * @return {*}
 */

//   async selectDbDomain(dbName) {
//     switch (dbName) {
//       case 'q_I1P1':
//         client = qlPlClient;
//         break;
//       case 'q_weberwmstroller_mgmt':
// 		console.log("toller DB connected");
//         client = tollerclient;
//         break;
//       case 'q_weberwms_mgmt':
//           client=this.pchnDBConfig;
//         //client = pchnClient;
// 		console.log("weber DB connected")
//         break;
//       default:
//         console.log('Err! No DataBase Connection is available based on the given Criteria.');
//         break;
//     }
//     return client;
//   }
	}