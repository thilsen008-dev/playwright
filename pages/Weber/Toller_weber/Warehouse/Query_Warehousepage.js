/*@author:Senthil
 **/
import { DbQuery } from "../../../../utility/DbQueryUtil";

export class QueryWarehouseModule extends DbQuery {

    async getdifferentStatuslabel(Status) {
        let label;
        switch (Status) {

            case "Available":
                label = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where pl_status ='A' order by pl_serialno desc limit 1", "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
                console.log("available label", label);

                break;
            case "Blocked":
                label = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where pl_status ='B' order by pl_serialno desc limit 1", "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
                console.log("Blocked label", label);
                break;

            default:
                break;
        }
        return label;


    }

    async getintransitOrder() {
        let Order = await this.selectTableColumn("select trol_recp_deliveryno from mm_trollerreceptheader mt where trol_status ='CR' order by trol_creation_date desc limit 1;", "trol_recp_deliveryno", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
        console.log("Intransit Order", Order);
        return Order;

    }
}