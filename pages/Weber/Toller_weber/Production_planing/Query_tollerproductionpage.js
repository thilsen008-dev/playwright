/*@author:Vijay
 **/
import { DbQuery } from "../../../../utility/DbQueryUtil";

export class Querytollerproduction extends DbQuery  {
    //Get the Available status label for stock transfer
    async materialbag() {
       let label = await this.selectTableColumn("select prod_code from mm_palletinfo mp limit 1",'prod_code','q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
       return label;
    
    }
    //Check the updates from DB after submit in UI
    async getinsertrow() {
        let label = await this.selectTableRow("select prod_code from mm_palletinfo mp limit 1;").catch(error => { console.error('An exception occurred:', error.name); });
        return label;
    }
}
