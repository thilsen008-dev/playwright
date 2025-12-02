
import axios from 'axios';
require('dotenv').config();
const https = require('https');

// vaultClient.js
    
      const ROLE_IDs=process.env.ROLE_ID;
      const SECRET_IDs=process.env.SECRET_ID;
       const SECRET_PATHs = process.env.SECRET_PATH;
       const VAULT_ADDRs=process.env.VAULT_ADDR;
       console.log("roleid:"+ ROLE_IDs)

       // Create an HTTPS Agent that disables SSL verification
       const httpsAgent = new https.Agent({ rejectUnauthorized: false });
    
      async function authenticateWithVaulttoken() {
        try {
            console.log(VAULT_ADDRs);
            //const response = await vault.approleLogin({ role_id:ROLE_IDs , secret_id: SECRET_IDs })
          const response = await axios.post(`${VAULT_ADDRs}/v1/auth/approle/login`, {
            role_id: ROLE_IDs,
           secret_id: SECRET_IDs,
         },{httpsAgent});// Pass the custom agent
    
          const token = response.data.auth.client_token;
          console.log('Authentication Successful!');
          return token;
        } catch (error) {
          console.error(' Vault Authentication Failed:', error.response?.data || error.message);
          process.exit(1);
        }
      }
    
     // **
     // * Fetch secrets from Vault using the obtained token.
     // */
     async function getSecret(secretPath) {
        //const secretPath="phoenix/gim/gim_automation";
       const token = await authenticateWithVaulttoken();
       console.log("path:"+ secretPath);
       console.log("tokenvalue:"+ token);
       console.log("vaultaddress:"+ VAULT_ADDRs);
       try {
         const response = await axios.get(`${VAULT_ADDRs}/${secretPath}`, {
           headers: { 'X-Vault-Token': token },
           httpsAgent,
         });
     
         console.log('Secret Data Retrieved Successfully');

         return response.data.data.data; // Vault KV v2 returns nested data
       } catch (error) {
         console.error('Error fetching secret:', error.response?.data || error.message);
       }
     }

module.exports = { authenticateWithVaulttoken, getSecret };  
