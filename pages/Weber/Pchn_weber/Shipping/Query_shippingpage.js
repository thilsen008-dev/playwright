/*@author:Vijay
 **/
import { DbQuery } from "../../../../utility/DbQueryUtil";

export class Querydeliveryordermonitoring extends DbQuery  {
    //Get the Available status label for stock transfer
    async DOnumber() {
       let label = await this.selectTableColumn("select distinct sdh.dh_deliveryno from sd_delivery_header sdh inner join sd_delivery_lineitem sdl on sdh.dh_deliveryno=sdl.dh_deliveryno inner join mm_palletinfo mp on sdl.dl_productcode =mp.prod_code where mp.pl_volume::decimal>0 and mp.pl_status='A' and sdl.dl_status in ('CR','PI') and sdl.dl_status in ('CR','PI');",'dh_deliveryno','q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
       return label;
    
    }
    //Check the updates from DB after submit in UI
    async getinsertrow() {
        let label = await this.selectTableRow("select prod_code from mm_palletinfo mp limit 1;").catch(error => { console.error('An exception occurred:', error.name); });
        return label;
    }
}
