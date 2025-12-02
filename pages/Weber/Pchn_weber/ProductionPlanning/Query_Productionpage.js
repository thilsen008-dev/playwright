/*@author:Senthil
 **/
import { DbQuery } from "../../../../utility/DbQueryUtil";

export class QueryProductionModule extends DbQuery {
    //Get the open order in production
    async getRecentOpenOrder() {
        let openOrder = await this.selectTableColumn("select pl_orderno from pl_processorder_header pph where pl_status in('IN','CR') and c_site='PCHN' order by pl_creationdate desc limit 1;", 'pl_orderno', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
        return openOrder;
    }

    async getOrderForMR() {
        let materialRequestOrder = await this.selectTableColumn("select pl_orderno from pl_processorder_header pph where COALESCE(pph.reservedqty ,'0')<>pph.pl_qty and pl_status in ('IN','CR') and c_site ='PCHN' order by pl_creationdate desc limit 1;", 'pl_orderno', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
        return materialRequestOrder;
    }

    async getSecondOrderForMR() {
        let secondOrder = await this.selectTableColumn("select pl_orderno from pl_processorder_header pph where COALESCE(pph.reservedqty ,'0')<>pph.pl_qty and pl_status in ('IN','CR') and c_site ='PCHN' order by pl_creationdate desc limit 1 offset 1;", 'pl_orderno', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
        return secondOrder;
    }

    async getZeroOpenQtyOrder(){
        let zeroOpenQtyOrder = await this.selectTableColumn("select pl_orderno from pl_processorder_header pph where pl_qty = reservedqty and pl_status in ('IN','CR') and c_site ='PCHN' order by pl_creationdate desc limit 1;", 'pl_orderno', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
        return zeroOpenQtyOrder;
    }

    async getReversalOrder(){
        let reversalOrder = await this.selectTableColumn("SELECT pl_orderno ,* FROM pl_processorder_header pph WHERE pl_status in ('IN','CP') and pph.pl_creationdate ::date >= CURRENT_DATE - INTERVAL '1 months' limit 1;", 'pl_orderno', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
        return reversalOrder;
    }
    async getReversedOrder(){
        let reversedOrder = await this.selectTableColumn("SELECT pl_orderno  FROM pl_processorder_header pph WHERE pl_status in ('PR') and pph.pl_creationdate ::date >= CURRENT_DATE - INTERVAL '3 months' limit 1;", 'pl_orderno', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
        return reversedOrder;   
    }
 
    
}

