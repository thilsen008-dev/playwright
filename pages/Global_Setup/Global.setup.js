var fs = require('fs');
const { GeneralMethod } = require('../../utility/GeneralUtil');
const { getSecret }=require('../../utility/VaultUtil');

let general = new GeneralMethod();
async function globalSetup(config) {
	//const { baseURL, storageState } = config.projects[0].use;
	const secrets = await getSecret(process.env.SECRET_PATH); // Fetch secrets from Vault
	process.env.PCHNPWD=secrets.Pchnpassword;
	process.env.PUSER=secrets.Pchnuser;               
	process.env.PDATABASE=secrets.Pchndatabase;		
	process.env.HOST=secrets.host;
	process.env.PORT=secrets.port;
	process.env.TDATABASE=secrets.Tollerdatabase;
	process.env.TUSERNAME=secrets.Tolleruser;
	process.env.TOLLERPWD=secrets.Tollerpassword;
	process.env.PCONNECTIONTIMEOUTMILLIS=secrets.PchnconnectionTimeoutMillis;
	process.env.TCONNECTIONTIMEOUTMILLIS=secrets.TollerconnectionTimeoutMillis;
	process.env.TMAX=secrets.Tollermax;
	process.env.TMIN=secrets.Tollermin;
	process.env.TOLLEREVICT=secrets.Tollerevict;
	
	var dir = 'videos';
	try {
		if (fs.existsSync(dir)) {
			fs.rmSync(dir, { recursive: true, force: true });
			console.log('The folder name ' + dir + ' is deleted');
		}
		fs.mkdirSync(dir);
		console.log('The folder name ' + dir + ' is created');
		general.deleteAllFilesInDir('./allure-results').then(() => {
			console.log('Removed all files from the specified directory');
		});
	}
	catch (error) {
		console.log('The error is ' + error.message)
	}
}
export default globalSetup;