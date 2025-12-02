/*@author:Vijay
 **/
import { DbQuery } from "../../../../utility/DbQueryUtil";

export class Querystockdecrease extends DbQuery {
   //Nc release
   async Ncpalletidno() {
      let pallet = await this.selectTableColumn("select prod_code from mm_palletinfo mp  where bin_sno ='260' and pl_status in ('A') and pl_volume !='0'and pl_expiry_date notnull and pl_prod_basevol notnull limit 1;", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return pallet;
   }
   //Nc release
   async Batchno() {
      let batch = await this.selectTableColumn("select pl_sap_batch from mm_palletinfo mp  where bin_sno ='260' and pl_status in ('A') and pl_volume !='0'and pl_expiry_date  notnull limit 1;", 'pl_batch_no', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return batch;
   }
   //Reception

   async getActiveOrder() {
      let receptionOrder = await this.selectTableColumn("select recp_ponumber, * from mm_receptionheader mr where recp_status in ('CR','PI')and recp_type = 'ZMSM' order by recp_sno desc ;", 'recp_ponumber', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return receptionOrder;
   }
   //material movement
   async prodcode() {
      let prod = await this.selectTableColumn("select prodcode,mvtid,palletid,mvtdate,sitecode from vm_phoenix_materialmovements_pchn vpmp where mvtid ='DI' limit 1;", 'prodcode', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return prod;
   }

   async palletno(siteCode) {
      if (siteCode == 'PCHN') {
         let pallet = await this.selectTableColumn("select pl_pallet from mm_palletinfo mp where pl_status='A' and pl_pallet ='PCHNPALLETFG' and pl_volume !='0' limit 1;", 'pl_pallet', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return pallet;
      }
      else if (siteCode == 'WPER') {
         let pallet = await this.selectTableColumn("select pl_pallet from mm_palletinfo mp where pl_status='A' and pl_pallet ='WPERPALLETFG' and pl_volume !='0'and c_site ='WPER' limit 1;", 'pl_pallet', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return pallet;
      }
   }
   async palletlabelno(siteCode) {
      if (siteCode == 'PCHN') {
         let pallet = await this.selectTableColumn("select pl_palletlabel,bin_sno from mm_palletinfo mp where pl_status='A' and pl_location<>'260' and pl_volume !='0'and pl_volume ~ '^[0-9]+$' and pl_billingexpiry_date notnull and bin_sno not in(select distinct bin_sno from mm_palletinfo mp where bin_sno not in (select distinct bin_sno  from wm_bin wb)) limit 1;", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return pallet;
      } else if (siteCode == 'WPER') {
         let pallet = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where c_site ='WPER' and pl_status ='A'and pl_pallet ='WPERPALLETFG'and pl_volume<>'0' and pl_volume ~ '^[0-9]+$' limit 1", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return pallet;
      }
   }
   async materialcode(siteCode) {
      if(siteCode =='PCHN'){
      let material = await this.selectTableColumn("select prod_code from mm_palletinfo mp where pl_status='A'and pl_productiondate notnull and pl_volume !='0'limit 1;", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return material;
      }else if(siteCode=='WPER'){
        let material = await this.selectTableColumn("select prod_code from mm_palletinfo mp where pl_status='A'and c_site ='WPER'and pl_productiondate notnull limit 1;", 'prod_code', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return material;
      }
   }
   //scrab booking
   async palletidscrapbooking(siteCode) {
      if (siteCode == 'PCHN') {
         let pallet = await this.selectTableColumn("select pl_pallet from mm_palletinfo mp where pl_pallet ='PCHNPALLETSF'and pl_volume !='0'and pl_status ='A'limit 1", 'pl_pallet', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return pallet;
      } else if (siteCode == 'WPER') {
         let pallet = await this.selectTableColumn("select pl_pallet from mm_palletinfo mp where pl_pallet ='WPERPALLETFG'and c_site ='WPER' and pl_volume !='0'and pl_status ='A'limit 1", 'pl_pallet', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return pallet;
      }


   }
   async palletlabelscrapbooking(siteCode) {
      if (siteCode == 'PCHN') {
         let palletlabel = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where pl_pallet ='PCHNPALLETSF'and pl_volume !='0'and pl_status ='A'limit 1", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      } else if (siteCode == 'WPER') {
         let palletlabel = await this.selectTableColumn("select * from mm_palletinfo mp where c_site ='WPER' and pl_pallet ='WPERPALLETFG' and pl_volume !='0'and pl_status ='A' limit 1", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      }

   }
   async prodescrapbooking(siteCode) {
      if (siteCode == 'PCHN') {
         let prodecode = await this.selectTableColumn("select prod_code from mm_palletinfo mp where pl_pallet ='PCHNPALLETSF'and pl_volume !='0'and pl_status ='A'limit 1;", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return prodecode;
      } else if (siteCode == 'WPER') {
         let prodecode = await this.selectTableColumn("select prod_code from mm_palletinfo mp where pl_pallet ='WPERPALLETFG'and pl_volume !='0'and pl_status ='A' and c_site ='WPER' limit 1;", 'prod_code', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return prodecode;
      }
   }
   //merge pallet
   async availablepalletlabel(sitecode) {
      if(sitecode=="PCHN"){
      let palletlabel = await this.selectTableColumn("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='A' and prod_code ='RM000544' and pl_batch_no='LIVEUPLOAD' and wb.bin_code in ('BD08');", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }else if(sitecode=="WPER"){
      let palletlabel = await this.selectTableColumn("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='A' and prod_code ='TG03019520906' and pl_batch_no='B20C01BG03' and wb.bin_code in ('BB03H2');", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }
   }
   async avtchildpalletlabel(siteCode) {
      if (siteCode=='PCHN'){
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='A' and prod_code ='RM000544' and pl_batch_no='LIVEUPLOAD' and wb.bin_code in ('BD08');", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }else if(siteCode=='WPER'){
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='A' and prod_code ='TG03019520906' and pl_batch_no='B20C01BG03' and wb.bin_code in ('BB03H2');", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }
      
   }
   async mergetheblockpalletlabel(siteCode) {
      if(siteCode=="PCHN"){
      let palletlabel = await this.selectTableColumn("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and prod_code ='RM000599' and pl_batch_no='LIVEUPLOAD' and wb.bin_code in ('BE01');", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }else if(siteCode=="WPER"){
      let palletlabel = await this.selectTableColumn("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code,* from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'  and mp.c_site in ('WPER') and prod_code ='TG03013200803' and pl_batch_no='B05C01B01' and wb.bin_code in ('BA01');", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }   
   }
   async blockchildpalletlabel(plantcode){
      if(plantcode=="PCHN"){
       let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and prod_code ='RM000599' and pl_batch_no='LIVEUPLOAD' and wb.bin_code in ('BE01');", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }else if(plantcode=="WPER"){
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code,* from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and mp.c_site in ('WPER') and prod_code ='TG03013200803'and mp.pl_inital_volume >'1'and pl_batch_no='B05C01B01' and wb.bin_code in ('BA01');;", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }
   }
   async blktoavailablemerged(siteCode) {
      if(siteCode=='PCHN'){
       let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='A'and prod_code ='RM000599';", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }else if(siteCode=='WPER'){
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code,* from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='A'and mp.c_site in ('WPER') and prod_code ='TG03013200803'", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      } 
   }
   async differntproducttomerge(siteCode) {
      if(siteCode=='PCHN'){
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and prod_code ='PPM00187';", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }else if(siteCode=='WPER'){
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code,* from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and mp.c_site in ('WPER') and prod_code ='TG01002200602'", 'pl_palletlabel', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
      }
    
   }
   async enterpalletlable() {
      let palletlabel = await this.selectTableColumn("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and prod_code ='PPM00187';", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   async differntbinloctomerge() {
      let palletlabel = await this.selectTableColumntwo("select pl_palletlabel ,wb.bin_code ,pl_status ,pl_batch_no,prod_code from mm_palletinfo mp inner join  wm_bin wb on mp.bin_sno =wb.bin_sno where pl_status ='B'and prod_code ='PPM00187' and bin_code ='BD09';", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   // material to material transfer 
   async palletidmtm(siteCode) {
      if (siteCode == 'PCHN') {
         let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETFG'and pl_uom in ('CT','KGM','BG') and pl_volume>='1' limit 1;", 'pl_pallet', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      } else if (siteCode == 'WPER') {
         let palletlabel = await this.selectTableColumn(" select pl_palletlabel ,* FROM mm_palletinfo mp INNER JOIN mm_material_description mmd ON mp.prod_code = mmd.prod_code left JOIN wm_tablgl wt ON mp.pl_status = wt.tab_code AND wt.tab_sno = '019'left join wm_bin wb on wb.bin_sno =mp.bin_sno WHERE mp.c_site = 'WPER' and mp.pl_status in ('A') and mp.pl_volume::numeric > 0 and mp.pl_cnfrmstatus = 'C' and wb.bin_type <>'NC80' limit 1;", 'pl_pallet', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      }

   }
   async palletlabelmtm(siteCode) {
      if (siteCode == 'PCHN') {
         let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETFG' and pl_status='A' and pl_volume>='1' and pl_billingexpiry_date notnull and pl_productiondate notnull and pl_comments !='Material Expired' limit 1;", 'pl_palletlabel', process.env.PDATABASE).catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      } else if (siteCode == 'WPER') {
         let palletlabel = await this.selectTableColumn(" select pl_palletlabel ,* FROM mm_palletinfo mp INNER JOIN mm_material_description mmd ON mp.prod_code = mmd.prod_code left JOIN wm_tablgl wt ON mp.pl_status = wt.tab_code AND wt.tab_sno = '019'left join wm_bin wb on wb.bin_sno =mp.bin_sno WHERE mp.c_site = 'WPER' and mp.pl_status in ('A') and mp.pl_volume::numeric > 0 and mp.pl_cnfrmstatus = 'C' and wb.bin_type <>'NC80' limit 1;", 'pl_palletlabel', process.env.TDATABASE).catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      }

   }

   async fromproduct() {
      let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume,pl_productiondate,pl_status from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETFG'and pl_uom in ('CT','KGM','BG') and pl_volume>='1' and Pl_status='A' limit 1;", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   async fgproduct() {
      let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume,pl_productiondate,pl_status from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETFG'and pl_uom in ('CT','KGM','BG') and pl_volume>='1' limit 1;", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   async Tomaterialselctforpchn() {
      let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETFG'and pl_uom in ('CT','KGM','BG') and pl_volume>='1';", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   //WPER plant this method using
   async Tomaterialselct(splitedvalue, splitedUOM, siteCode) {
      if (siteCode == 'PCHN') {
         let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETFG'and pl_uom in ('CT','KGM','BG') and pl_volume>='1';", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      } else if (siteCode == 'WPER') {
         let palletlabel = await this.selectTableColumn(`select pl_palletlabel ,* FROM mm_palletinfo mp INNER JOIN mm_material_description mmd ON mp.prod_code = mmd.prod_code left JOIN wm_tablgl wt ON mp.pl_status = wt.tab_code AND wt.tab_sno = '019'left join wm_bin wb on wb.bin_sno =mp.bin_sno WHERE mp.c_site = 'WPER' and mp.pl_status in ('A') and mp.prod_code <>'${splitedvalue}'and mp.pl_uom='${splitedUOM}'and mp.pl_volume::numeric > 0 and mp.pl_cnfrmstatus = 'C' and wb.bin_type <>'NC80' limit 1;`, 'prod_code', 'q_weberwmstroller_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
         return palletlabel;
      }
   }
   async TomaterialselctforSG() {
      let palletlabel = await this.selectTableColumn("select pl_pallet ,pl_palletlabel ,c_site ,prod_code ,pl_volume from mm_palletinfo mp where c_site ='PCHN' and pl_pallet ='PCHNPALLETRM'and pl_volume>='1';", 'prod_code', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }


   //Rework declaration
   async RWpalletlabel() {
      let palletlabel = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where pl_status ='A' and pl_inital_volume >'1'and pl_volume !='0'and bin_sno notnull and pl_stored_date notnull limit 1;", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   async RWzeroqtypalletlabel() {
      let palletlabel = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where pl_status ='A' and pl_inital_volume ='0' and pl_stored_date notnull limit 1;", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   async palletidRW() {
      let palletid = await this.selectTableColumn("select pl_pallet,pl_volume from mm_palletinfo mp where pl_status ='A' and pl_volume <>'0' and pl_volume ~ '^[0-9]+(\.0+)?$'and pl_stored_date notnull limit 1;", 'pl_pallet', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletid;
   }




   //Check the updates from DB after submit in UI
   // async getinsertrow() {
   //     let label = await this.selectTableRow("select prod_code from mm_palletinfo mp limit 1;").catch(error => { console.error('An exception occurred:', error.name); });
   //     return label;
   // }

   //Pallet Status Change //Senthil

   async getdbpalletvalue() {

      var label = await this.selectTableColumn("select pl_status,pl_palletlabel  from mm_palletinfo where pl_status  in ('A','B')order by pl_serialno desc  limit  1", 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });
      var status = await this.selectTableColumn("select pl_status,pl_palletlabel  from mm_palletinfo where pl_status  in ('A','B')order by pl_serialno desc  limit  1", 'pl_status', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });

      const lastop = {
         label: label,
         status: status,
      }
      console.log(lastop);
      return lastop;

   }

   //Pallet Status Change
   async getdbrecentpalletid(siteCode) {
      if (siteCode == 'PCHN') {
         var palletid = await this.selectTableColumn("select  * from mm_palletinfo mp where pl_pallet not in ('PCHNPALLETRM','PCHNPALLETFG','PCHNPALLETCM','PCHNPALLETSF','PCHNPALLETPM') order by pl_serialno desc limit 1", "pl_pallet", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
         return palletid;
      }
      else if (siteCode == 'WPER') {
         var palletid = await this.selectTableColumn("select  * from mm_palletinfo mp where pl_pallet not in ('PWADPALLETFG') order by pl_serialno desc limit 1;", "pl_pallet", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
         return palletid;
      }

   }

   async getavailableLabel() {
      var palletLabel = await this.selectTableColumn("select pl_palletlabel from mm_palletinfo mp where pl_status ='A' and pl_volume >'1' order by pl_serialno desc limit 1;", "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });

      return palletLabel;
   }

   //pallet information

   // async getdbrecentpalletid() {
   //    var palletid = await this.selectTableColumn("select  * from mm_palletinfo mp where pl_pallet not in ('PCHNPALLETRM','PCHNPALLETFG','PCHNPALLETCM','PCHNPALLETSF','PCHNPALLETPM') order by pl_serialno desc limit 1", "pl_pallet", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
   //    return palletid;

   // }
   //material issue
   async pickthepalletmi(product) {
      let palletlabel = await this.selectTableColumn(`SELECT mp.prod_code,wb.bin_type, mp.pl_palletlabel,*FROM mm_palletinfo mp INNER JOIN wm_bin wb ON mp.bin_sno = wb.bin_sno WHERE mp.prod_code = '${product}'AND mp.pl_status = 'A' AND mp.pl_cnfrmstatus = 'C' AND wb.bin_type NOT IN ('SL50', 'NC80') and mp.pl_volume!='0' limit 1;`, 'pl_palletlabel', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }
   async pickqtymi(product) {
      let palletlabel = await this.selectTableColumn(`SELECT mp.prod_code,wb.bin_type, mp.pl_palletlabel,*FROM mm_palletinfo mp INNER JOIN wm_bin wb ON mp.bin_sno = wb.bin_sno WHERE mp.prod_code = '${product}'AND mp.pl_status = 'A' AND mp.pl_cnfrmstatus = 'C' AND wb.bin_type NOT IN ('SL50', 'NC80') and mp.pl_volume!='0' limit 1;`, 'pl_volume', 'q_weberwms_mgmt').catch(error => { console.error('An exception occurred:', error.name); });//query,column name,db name
      return palletlabel;
   }

   // @author:Senthil 

   async getdifferentStatuslabel(Status, siteCode) {
      let label;
      if (siteCode == 'PCHN') {

         switch (Status) {

            case "Available":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='A'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("available label", label);

               break;
            case "Blocked":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='B'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Blocked label", label);
               break;
            case "Picked":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='P'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Picked label", label);
               break;
            case "Reserved":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='R'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Reserved label", label);
               break;
            case "Rework Declaration":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='RW'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Rework Declaration label", label);
               break;
            case "Dispatched":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='EX'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1;`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Dispatched label", label);
               break;
            case "Quality Pending":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='QP'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1;`, "pl_palletlabel", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Quality Pending label", label);
               break;

            default:
               break;
         }
         return label;
      } else if (siteCode == 'WPER') {

         switch (Status) {

            case "Available":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='A'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("available label", label);
               break;

            case "Blocked":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='B'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Blocked label", label);
               break;
            case "Picked":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='P'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Picked label", label);
               break;
            case "Reserved":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='R'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Reserved label", label);
               break;
            case "Rework Declaration":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='RW'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Rework Declaration label", label);
               break;
            case "Dispatched":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='EX'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1;`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Dispatched label", label);
               break;
            case "Quality Pending":
               label = await this.selectTableColumn(`select pl_palletlabel from mm_palletinfo mp where pl_status ='QP'and pl_volume >'1' and c_site = '${siteCode}' order by pl_serialno desc limit 1;`, "pl_palletlabel", "q_weberwmstroller_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
               console.log("Quality Pending label", label);
               break;

            default:
               break;
         }
         return label;
      }



   }

   //Warehouse

   async getExistingWarehouse() {
      var existingWarehouse = await this.selectTableColumn("select wh_code from wm_warehouse ww where wh_status in ('N','Y') limit 1;", "wh_code", "q_weberwms_mgmt").catch(error => { console.error('An exception occurred:', error.name); });
      return existingWarehouse;

   }

}