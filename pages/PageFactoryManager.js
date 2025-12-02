const { LoginPage } = require('../pages/LoginPage');
const { GeneralMethod } = require('../utility/GeneralUtil');
const { Tollerproduction } = require('../pages/Weber/Toller_weber/Production_planing/Toller_productionpage');
const { HomePage } = require('../pages/HomePage')
const { Deliveryordermonitoring } = require('../pages/Weber/Pchn_weber/Shipping/Deliveryordermonitoringpage');
const { Qualityindicator } = require('../pages/Weber/Toller_weber/Qualification/Qualityindicatormonitorpage');
const { Consumption } = require('../pages/Weber/Toller_weber/Toller_Report/Consumption_reportpage');
const { Truckallocation } = require('../pages/Weber/Pchn_weber/Shipping/Truck_allocationpage');
const { Stockincrease } = require('../pages/Weber/Pchn_weber/Warehouse/Stock_increasepage');
const { Stockdecrease } = require('../pages/Weber/Pchn_weber/Warehouse/Stock_decreasepage');
const { Qualityspecification } = require('../pages/Weber/Pchn_weber/Quality_Management/Qualityspecificationpage');
const { Ncrelease } = require('../pages/Weber/Pchn_weber/Warehouse/Nc_Releasepage');
const { Productwiselocation } = require('../pages/Weber/Pchn_weber/Warehouse/Productwise_location');
const { Binlocation } = require('../pages/Weber/Pchn_weber/Warehouse/Bin_locationpage');
const { Materialmovement } = require('../pages/Weber/Pchn_weber/Warehouse/Material_movementpage');
const { BatchMovement } = require('../pages/Weber/Pchn_weber/Warehouse/BatchMovementpage');
const { StockTransfer } = require('../pages/Weber/Pchn_weber/Warehouse/StockTransferpage');
const { CostCentreConsumption } = require('../pages/Weber/Pchn_weber/Warehouse/CostCentreConsumptionpage');
const { PalletStatusChange } = require('../pages/Weber/Pchn_weber/Quality_Management/PalletStatusChangepage');
const { PalletInformation } = require('../pages/Weber/Pchn_weber/Warehouse/PalletInformationpage');
const { ReceptionMonitoring } = require('../pages/Weber/Pchn_weber/Warehouse/ReceptionMonitoringpage');
const { StockReduction } = require('../pages/Weber/Pchn_weber/Warehouse/StockReductionpage');
const { QualityIndicatorMaster } = require('../pages/Weber/Pchn_weber/Quality_Management/QualityIndicatorMasterpage');
const { Scrabbooking } = require('../pages/Weber/Pchn_weber/Warehouse/Scrab_bookingpage');
const { Mergepallet } = require('../pages/Weber/Pchn_weber/Warehouse/Merge_palletpage');
const { Materialtomaterial } = require('../pages/Weber/Pchn_weber/Warehouse/Materialtomaterial_transferpage');
const { Reworkdeclaration } = require("../pages/Weber/Pchn_weber/Warehouse/Rework_Declarationpage");
const { LabelReprint } = require('../pages/Weber/Pchn_weber/Warehouse/LabelReprintpage');
const { BinwiseStock } = require('../pages/Weber/Pchn_weber/Warehouse/BinwiseStockpage');
const { SplitPallet } = require('../pages/Weber/Pchn_weber/Warehouse/SplitPalletpage');
const { MaterialRequest } = require('../pages/Weber/Pchn_weber/Warehouse/MaterialRequestpage');
const { ReworkConfirmation } = require('../pages/Weber/Pchn_weber/Warehouse/ReworkConfirmationpage');
const { PalletManagement } = require('../pages/Weber/Pchn_weber/Warehouse/PalletManagementpage');
const { ProductMaster } = require('../pages/Weber/Pchn_weber/Warehouse/ProductMasterpage');
const { CustomerMaster } = require('../pages/Weber/Pchn_weber/Warehouse/CustomerMasterpage');
const { UomMaster } = require('../pages/Weber/Pchn_weber/Warehouse/UomMasterpage');
const { SupplierMasterList } = require('../pages/Weber/Pchn_weber/Warehouse/SupplierMasterListpage');
const { Area } = require('../pages/Weber/Pchn_weber/Warehouse/Areapage');
const { Warehouse } = require('../pages/Weber/Pchn_weber/Warehouse/Warehousepage');
const { ProcessOrderMonitoring } = require('../pages/Weber/Pchn_weber/ProductionPlanning/ProcessOrderMonitoringpage');
const { ProductionOrderConfirmation } = require('../pages/Weber/Pchn_weber/ProductionPlanning/ProductionOrderConfirmationpage');
const { ProductionReversal } = require('../pages/Weber/Pchn_weber/ProductionPlanning/ProductionReversalpage');
const { Materialissue } = require('../pages/Weber/Pchn_weber/Warehouse/Material_issuepage');
const { Qualitysampling } = require('../pages/Weber/Pchn_weber/ProductionPlanning/Qualitysamplingpage');
const { Vendorreturn } = require('../pages/Weber/Pchn_weber/Warehouse/Vendor_Returnpage');
const { Uomconversion } = require('../pages/Weber/Pchn_weber/Warehouse/Uom_conversionpage');
const { TollerStockCockpit } = require('../pages/Weber/Toller_weber/Warehouse/StockCockpitpage');
const { TollerReception } = require('../pages/Weber/Toller_weber/Warehouse/TollerReceptionpage');
const{Zonelocation}=require('../pages/Weber/Pchn_weber/Warehouse/Zonepage');


class PageFactoryManager {
    getLogin(page) {
        this.login = new LoginPage(page);
        return this.login;
    }
    getGeneral() {
        this.general = new GeneralMethod();
        return this.general;
    }
    getHome(page) {
        this.home = new HomePage(page);
        return this.home;
    }
    getTollerproduction(page) {
        this.Tollerproduction = new Tollerproduction(page);
        return this.Tollerproduction;
    }
    getDeliveryordermonitoring(page) {
        this.Deliveryordermonitoring = new Deliveryordermonitoring(page);
        return this.Deliveryordermonitoring;
    }
    gettruckallocation(page) {
        this.Truckallocation = new Truckallocation(page);
        return this.Truckallocation;
    }
    getQualityindicatormonitoring(page) {
        this.Qualityindicator = new Qualityindicator(page);
        return this.Qualityindicator;
    }
    getQuailtyspecification(page) {
        this.Qualityspecification = new Qualityspecification(page);
        return this.Qualityspecification;
    }
    getconsumptionreport(page) {
        this.Consumption = new Consumption(page);
        return this.Consumption;
    }
    getstockincrease(page) {
        this.Stockincrease = new Stockincrease(page);
        return this.Stockincrease;
    }
    getstockdecrease(page) {
        this.Stockdecrease = new Stockdecrease(page);
        return this.Stockdecrease;
    }
    getncrelease(page) {
        this.Ncrelease = new Ncrelease(page)
        return this.Ncrelease;
    }
    getproductwiselocation(page) {
        this.Productwiselocation = new Productwiselocation(page);
        return this.Productwiselocation;
    }
    getbinlocation(page) {
        this.Binlocation = new Binlocation(page);
        return this.Binlocation;
    }
    getmaterialmvt(page) {
        this.Materialmovement = new Materialmovement(page);
        return this.Materialmovement;
    }
    getscrabbooking(page) {
        this.Scrabbooking = new Scrabbooking(page);
        return this.Scrabbooking;
    }
    getmergepallet(page) {
        this.Mergepallet = new Mergepallet(page);
        return this.Mergepallet;
    }
    getmaterialtomaterialtransfer(page) {
        this.Materialtomaterial = new Materialtomaterial(page);
        return this.Materialtomaterial;
    }
    getreworkdeclaration(page) {
        this.Reworkdeclaration = new Reworkdeclaration(page);
        return this.Reworkdeclaration;
    }

    checkBatchMovement(page) {
        this.BatchMovement = new BatchMovement(page);
        return this.BatchMovement;
    }
    checkStockTransfer(page) {
        this.StockTransfer = new StockTransfer(page);
        return this.StockTransfer;
    }
    checkCostCentreConsumption(page) {
        this.CostCentreConsumption = new CostCentreConsumption(page);
        return this.CostCentreConsumption;
    }
    checkPalletStatusChange(page) {
        this.PalletStatusChange = new PalletStatusChange(page);
        return this.PalletStatusChange;
    }
    checkPalletInformation(page) {
        this.PalletInformation = new PalletInformation(page);
        return this.PalletInformation;
    }
    checkReceptionmonitoring(page) {
        this.ReceptionMonitoring = new ReceptionMonitoring(page);
        return this.ReceptionMonitoring;
    }
    checkStockReduction(page) {
        this.StockReduction = new StockReduction(page);
        return this.StockReduction;
    }
    checkQualityIndicatorMaster(page) {
        this.QualityIndicatorMaster = new QualityIndicatorMaster(page);
        return this.QualityIndicatorMaster;
    }
    checkLabelReprint(page) {
        this.LabelReprint = new LabelReprint(page);
        return this.LabelReprint;
    }
    checkBinwiseStock(page) {
        this.BinwiseStock = new BinwiseStock(page);
        return this.BinwiseStock;
    }
    checkSplitPallet(page) {
        this.SplitPallet = new SplitPallet(page);
        return this.SplitPallet;
    }
    checkMaterialRequest(page) {
        this.MaterialRequest = new MaterialRequest(page);
        return this.MaterialRequest;
    }
    checkReworkConfirmation(page) {
        this.ReworkConfirmation = new ReworkConfirmation(page);
        return this.ReworkConfirmation;
    }

    checkPalletManagement(page) {
        this.PalletManagement = new PalletManagement(page);
        return this.PalletManagement;
    }
    checkProductMaster(page) {
        this.ProductMaster = new ProductMaster(page);
        return this.ProductMaster;
    }
    checkCustomerMaster(page) {
        this.CustomerMaster = new CustomerMaster(page);
        return this.CustomerMaster;
    }
    checkUomMaster(page) {
        this.UomMaster = new UomMaster(page);
        return this.UomMaster;
    }
    checkSupplierMasterList(page) {
        this.SupplierMasterList = new SupplierMasterList(page);
        return this.SupplierMasterList;
    }
    checkAreaModule(page) {
        this.Area = new Area(page);
        return this.Area;
    }
    checkWarehouseLocation(page) {
        this.Warehouse = new Warehouse(page);
        return this.Warehouse;
    }
    checkProcessOrderMonitoring(page) {
        this.ProcessOrderMonitoring = new ProcessOrderMonitoring(page);
        return this.ProcessOrderMonitoring;
    }
    checkProductionOrderConfirmation(page) {
        this.ProductionOrderConfirmation = new ProductionOrderConfirmation(page);
        return this.ProductionOrderConfirmation;
    }
    checkProductionReversal(page) {
        this.ProductionReversal = new ProductionReversal(page);
        return this.ProductionReversal;
    }
    getmaterialissue(page) {
        this.Materialissue = new Materialissue(page);
        return this.Materialissue;
    }
    getvendorreturn(page) {
        this.Vendorreturn = new Vendorreturn(page);
        return this.Vendorreturn;
    }
    getqualitysampling(page) {
        this.Qualitysampling = new Qualitysampling(page);
        return this.Qualitysampling;
    }
    getuomconversion(page) {
        this.Uomconversion = new Uomconversion(page);
        return this.Uomconversion;
    }

    checkTollerStockCockpit(page) {

        this.TollerStockCockpit = new TollerStockCockpit(page);
        return this.TollerStockCockpit;

    }

    checkTollerReception(page) {
        this.TollerReception = new TollerReception(page);
        return this.TollerReception;
    }
     //WPER plant
    getzonelocation(page){
        this.Zonelocation=new Zonelocation(page);
        return this.Zonelocation;
    }
}
module.exports = { PageFactoryManager };
