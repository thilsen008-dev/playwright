import { GeneralMethod } from '../utility/GeneralUtil';
import { AssertionUtil } from '../utility/AssertionUtil';
var assert;
let general = new GeneralMethod();

export class HomePage {

    constructor(page) {
        this.page = page;
        general = new GeneralMethod(this.page);
        assert = new AssertionUtil(this.page);

        this.selecttheplantoption = page.locator('//button[@id="dropdownManual"]');
        this.selecttheweberbusiness = page.locator('//span[contains(text(),"Weber")]');
        this.selecttheBoardsbusiness = page.locator('(//span[contains(text(),"Boards")])[1]');
        this.selectthetollerplant = page.locator('//span[contains(text(),"WTPER - Drychem Chemicals Pvt Ltd ")]');
        this.selectthewarehouse = page.locator("//span[normalize-space()='WPER - Perundurai Warehouse']");
        this.selecttheboardspalnt = page.locator('//span[contains(text()," I1P1 - Chennai Boards ")]');
        this.productionmainmenu = page.locator('(//span[@class="menu-text"][normalize-space()="Production Planning"])[1]');
        this.productionsubmenu = page.locator('//span[@class="menu-text"][normalize-space()="Production"]');
        this.tollerproductionmenu = page.locator('//div[contains(text(),"Toller Production")]');// click on pallet info
        this.pchnplant = page.locator('//span[contains(text(),"PCHN - Chennai")]');
        this.homeoption = page.locator("(//div[@id='btnHome'])[1]");

        this.shippingmenu = page.locator('(//span[contains(text(),"Shipping")])[1]');
        this.orderschedulingmenu = page.locator('(//span[contains(text(),"Order Scheduling")])[1]');
        this.deliveryordermenu = page.locator('//div[@id="Delivery Order Monitoring"]');
        //Qualification
        this.Qualitymanagementmenu = page.locator("//a[@href='/quality']");
        this.Qualificationmenu = page.locator("//span[normalize-space()='Qualification']");
        this.Qualityindicatiorsubmenu = page.locator('//div[contains(text(),"Quality Indicator Master")]');
        this.Qualityspecificationsubmenu = page.locator('//div[contains(text(),"Quality Specification")]');
        //Toller report
        this.Reportmenu = page.locator('(//span[contains(text(),"Reports")])[1]');
        this.Tollerreportmenu = page.locator('(//span[contains(text(),"Toller Report")])[1]');
        this.consumptionsunmenu = page.locator('//div[contains(text(),"Consumption Report")]');
        //truck allocation menu
        this.truckallocationmenu = page.locator("//div[contains(text(),'Truck Allocation')]");
        //stock increase menu
        this.Warehousemenu = page.locator("(//span[contains(text(),'Warehouse')])[1]");
        this.Phy_inv_adjustmentmenu = page.locator("//span[contains(text(),'Phy. Inv. Adjustment')]");
        this.stockincreasemenu = page.locator("//div[contains(text(),' Phy. Inv. Stock Increase (701) ')]");
        this.stockdecreasemenu = page.locator("//div[contains(text(),'Phy. Inv. Stock Decrease (702)')]")
        //NC release menu
        this.Stockmovementsmenu = page.locator("(//span[contains(text(),'Stock Movement')])[1]");
        this.Ncreleasemenu = page.locator("//div[@id='NC Release']");
        //stock consulation
        this.Stockconsulationmenu = page.locator("(//span[contains(text(),'Stock Consultation')])[1]");
        this.productwiselocation = page.locator("//div[@id='Product Wise Location']")
        //bin location
        this.Locationmenu = page.locator("//span[@class='menu-text'][normalize-space()='Locations']");
        this.binmenu = page.locator("//div[contains(text(),'Bin')]");
        //material mvt
        this.materialmvt = page.locator("//div[contains(text(),'Material Movement')]")
        //version
        this.version = page.locator("//div[@id='idToogle']/div[2]");
        //Batch Movement
        this.batchMovementMenu = page.locator("//div[contains(text(),'Batch Movement')]");
        //Stock Transfer
        this.stockTransfermenu = page.locator('//div[contains(text(),"Stock Transfer")]');
        //Cost Centre Consumption
        this.costCenterConsumptionMenu = page.locator('//div[contains(text(),"Cost Centre Consumption")]');
        //PalletStatusChange
        this.palletStatusChangeMenu = page.locator("//div[contains(text(),'Pallet Status Change')]");
        //Pallet Information
        this.palletInformationTranMenu = page.locator("//div[contains(text(),'Pallet Information')]");
        //Receipts
        this.selectreceiptsmodule = page.locator("//span[@class='menu-text'][normalize-space()='Receipts']");
        this.selectreceptionmonitoring = page.locator("//div[contains(text(),'Reception Monitoring')]");
        //Stock Reduction
        this.stockReductionmenu = page.locator("//div[contains(text(),'Stock Reduction (Z02)')]");
        //Quality Indicator Master
        this.qualityIndicatorMasterMenu = page.locator("//div[contains(text(),'Quality Indicator Master')]");
        //scarb booking
        this.scrabbookingmenu = page.locator("//div[contains(text(),'Scrap Booking (551)')]");
        //merge pallet
        this.Mergepalletmenu = page.locator("//div[contains(text(),'Merge Pallet')]");
        //rework declaration
        this.reworkdeclarationmenu = page.locator("//div[contains(text(),'Rework Declaration')]");
        // material to material transfer
        this.materialtomaterialmenu = page.locator("//div[contains(text(),'Material to Material Transfer (Z39)')]");
        //Label Reprint
        this.labelReprintmenu = page.locator("//div[contains(text(),'Label Reprint')]");
        //Binwise Stock
        this.binwiseStock = page.locator("//div[contains(text(),'Bin Wise Stock')]");
        //split pallet
        this.splitPalletmenu = page.locator("//div[contains(text(),'Split Pallet')]");
        //Material Request
        this.materialRequestmenu = page.locator("//div[contains(text(),'Material Request')]");
        //Rework Confirmation
        this.reworkConfirmation = page.locator("//div[contains(text(),'Rework Confirmation')]");
        //Pallet Management
        this.palletManagement = page.locator("//div[contains(text(),'Pallet Management')]");
        //Mater date
        this.masterDataMainMenu = page.locator("//span[@class='menu-text'][normalize-space()='Master Data']");
        this.productMaster = page.locator("//div[contains(text(),'Product Master')]");
        //customer master
        this.customerMaster = page.locator("//div[contains(text(),'Customer Master')]");
        //Uom Master Menu
        this.uomMastermenu = page.locator("//div[contains(text(),'UOM Master')]");
        //supplier master list
        this.supplierMasterListmenu = page.locator("//div[contains(text(),'Supplier Master')]");
        //Area
        this.areamenu = page.locator("//div[contains(text(),'Area')]");
        //Warehouse
        this.warehouse = page.locator("//div[contains(text(),'Warehouse')]");
        //Material issue
        this.materialissuemenu = page.locator("//div[contains(text(),'Material Issue')]");
        //Process Order Monitoring
        this.processOrderMonitoringMenu = page.locator("//div[contains(text(),'Process Order Monitoring')]");
        //Production Order Confirmation
        this.productionOrderConfirmationMenu = page.locator("//div[contains(text(),'Production Order Confirmation')]");
        //productionReversal
        this.productoionReversalMenu = page.locator("//div[contains(text(),'Production Reversal')]");
        //vendor return
        this.receiptionmenu = page.locator("(//span[@class='menu-text'][normalize-space()='Receipts'])[1]");
        this.vendorreturnmenu = page.locator("//div[@id='Vendor Return']");
        //Quality sampling
        this.pchnproductionmainmenu = page.locator("(//span[@class='menu-text'][normalize-space()='Production Planning'])[1]");
        this.pchnproductionmenu = page.locator("//span[@class='menu-text'][normalize-space()='Production']");
        this.qualitysamplingsubmenu = page.locator("//div[contains(text(),'Quality Sampling')]");
        //Uom conversion
        this.uomconversionmenu = page.locator("//div[contains(text(),'UOM Conversion')]");
        //Toller StockCockpit
        this.stockCockpitmenu = page.locator("//div[contains(text(),' Stock Cockpit ')]");
        //Toller Reception
        this.tollerReceptionMenu = page.locator("//div[contains(text(),' Toller Reception ')]");
        //zone_WPER
        this.Zonemenuwper = page.locator("//div[contains(text(),'Zone')]");

    }
    async selectthebusiness(menu, plant) {
        console.log(plant);
        switch (menu) {
            case menu = 'Weber':
                await general.clickElement(this.selecttheplantoption)
                await general.clickElement(this.selecttheweberbusiness)
                if (plant == 'PCHN') {
                    await general.clickElement(this.pchnplant);
                    break;
                }
                else if (plant == 'WTPER') {
                    await general.clickElement(this.selectthetollerplant)
                    break;

                }
                else if (plant == 'WPER') {
                    await general.clickElement(this.selectthewarehouse);
                    break;
                }
                else {
                    console.log("plant is available");
                }
                break;
            case menu = 'Boards':
                await general.clickElement(this.selecttheplantoption)
                await general.clickElement(this.selecttheBoardsbusiness)
                if (plant == '1lPl')
                    await general.clickElement(this.selecttheboardspalnt)
                break;

            default:
                console.log('No Menu Find')
                break;
        }
    }
    async navigateToTransactionMenu(menu,) {
        let mainMenu;
        switch (menu) {
            case menu = 'Toller Production':
                await general.clickElement(this.productionmainmenu);
                await general.clickElement(this.productionsubmenu);
                //await this.page.waitForTimeout(3000);
                //  await this .waitForPageToLoad(this.page);
                await general.clickElement(this.tollerproductionmenu);
                break;
            // await page.waitForTimeout(5000);
            //await this.page.waitForTimeout(30000);

            //await assert.toHaveTitle(this.page, 'Pallet Info');
            case 'Delivery order monitoring':
                await this.page.waitForTimeout(1000);
                await general.clickElement(this.shippingmenu);
                await general.clickElement(this.orderschedulingmenu);
                await general.clickElement(this.deliveryordermenu);
                break;
            case 'Truck allocation':
                await general.clickElement(this.shippingmenu);
                await general.clickElement(this.orderschedulingmenu);
                await general.clickElement(this.truckallocationmenu);
                break;
            case 'Qualification':
                await general.clickElement(this.Qualitymanagementmenu);
                await general.clickElement(this.Qualificationmenu);
                await general.clickElement(this.Qualityindicatiorsubmenu);
                break;
            case 'Quality Specification':
                await general.clickElement(this.Qualitymanagementmenu);
                await general.clickElement(this.Qualificationmenu);
                await general.clickElement(this.Qualityspecificationsubmenu);
                break;
            case 'Toller Report':
                await general.clickElement(this.Reportmenu);
                await general.clickElement(this.Tollerreportmenu);
                await general.clickElement(this.consumptionsunmenu);
                break;
            case 'Stock Increase':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Phy_inv_adjustmentmenu);
                await general.clickElement(this.stockincreasemenu);
                break;
            case 'Stock decrease':
                await this.page.waitForTimeout(1000);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Phy_inv_adjustmentmenu);
                await general.clickElement(this.stockdecreasemenu);
                break;
            case 'NC Release':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.Ncreleasemenu);
                break;
            case 'Productwise location':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockconsulationmenu);
                await general.clickElement(this.productwiselocation);
                break;
            case 'Bin':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Locationmenu);
                await general.clickElement(this.binmenu);
                break;
            case 'Zone'://WPER
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Locationmenu);
                await general.clickElement(this.Zonemenuwper);
                break;
            case 'Material movement':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.materialmvt);
                mainMenu = 'production planing'
                break;

            case 'Batch Movement':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.batchMovementMenu);
                break;

            case 'Cost Centre Consumption':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.costCenterConsumptionMenu);
                break;
            case 'Pallet Status Change':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Qualitymanagementmenu);
                await general.clickElement(this.Qualificationmenu);
                await general.clickElement(this.palletStatusChangeMenu);
                break;
            case 'Stock Transfer':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.stockTransfermenu);
                break;
            case 'Pallet Information':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockconsulationmenu);
                await general.clickElement(this.palletInformationTranMenu);
                break;
            case 'Reception Monitoring':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.selectreceiptsmodule);
                await general.clickElement(this.selectreceptionmonitoring);
                break;
            case 'Stock Reduction':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockconsulationmenu);
                await general.clickElement(this.stockReductionmenu);
                break;
            case 'Quality Indicator Master':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Qualitymanagementmenu);
                await general.clickElement(this.Qualificationmenu);
                await general.clickElement(this.qualityIndicatorMasterMenu);
                break;
            case 'Scrab Booking':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.scrabbookingmenu);
                break;
            case 'Merge Pallet':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.Mergepalletmenu);
                break;
            case 'Material to Material movements':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.materialtomaterialmenu);
                break;
            case 'Rework Declaration':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.reworkdeclarationmenu);
                break;
            case 'Label Reprint':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockconsulationmenu);
                await general.clickElement(this.labelReprintmenu);
                break;
            case 'Binwise Stock':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockconsulationmenu);
                await general.clickElement(this.binwiseStock);
                break;
            case 'Split Pallet':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.splitPalletmenu);
                break;
            case 'Material Request':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.materialRequestmenu);
                break;

            case 'Rework Confirmation':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.reworkConfirmation);
                break;

            case 'Pallet Management':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.palletManagement);
                break;
            case 'Product Master':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.masterDataMainMenu);
                await general.clickElement(this.productMaster);
                break;
            case 'Customer Master':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.masterDataMainMenu);
                await general.clickElement(this.customerMaster);
                break;
            case 'Uom Master':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.masterDataMainMenu);
                await general.clickElement(this.uomMastermenu);
                break;
            case 'Supplier Master List':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.masterDataMainMenu);
                await general.clickElement(this.supplierMasterListmenu);
                break;
            case 'Area':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Locationmenu);
                await general.clickElement(this.areamenu);
                break;
            case 'Warehouse':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Locationmenu);
                await general.clickElement(this.warehouse);
                break;
            case 'Material Issue':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.materialissuemenu);
                break;
            case 'Process Order Monitoring':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.productionmainmenu);
                await general.clickElement(this.productionsubmenu);
                await general.clickElement(this.processOrderMonitoringMenu);
                break;
            case 'Production Order Confirmation':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.productionmainmenu);
                await general.clickElement(this.productionsubmenu);
                await general.clickElement(this.productionOrderConfirmationMenu);
                break;
            case 'Production Reversal':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.productionmainmenu);
                await general.clickElement(this.productionsubmenu);
                await general.clickElement(this.productoionReversalMenu);
                break;
            case 'Vendor Return':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.receiptionmenu);
                await general.clickElement(this.vendorreturnmenu);
                break;
            case 'Quality Sampling':
                await general.clickElement(this.pchnproductionmainmenu);
                await general.clickElement(this.pchnproductionmenu);
                await general.clickElement(this.qualitysamplingsubmenu);
                break;
            case 'Uom Conversion':
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockmovementsmenu);
                await general.clickElement(this.uomconversionmenu);
                break;

            case 'Toller Stock Cockpit':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.Stockconsulationmenu);
                await general.clickElement(this.stockCockpitmenu);
                break;

            case 'Toller Reception':
                await general.clickElement(this.homeoption);
                await general.clickElement(this.Warehousemenu);
                await general.clickElement(this.receiptionmenu);
                await general.clickElement(this.tollerReceptionMenu);
                break;


            default:
                console.log('No Menu Find')
                break;
        }
        /*   await assert.toHaveText(this.liHomeMenu, Home);
           await assert.toHaveText(this.liMainMenu, mainMenu);
            await assert.toHaveText(this.liSubMenu, menu);*/
    }
    async clickTopalletinfoScreen(transaction, pageTitle) {
        await general.clickElement(this.reprintmenu);
        await assert.toHaveText(this.liTransaction, transaction);
        await assert.toHaveTitle(this.page, pageTitle);
    }

    async selectthehomeoption() {
        await this.page.waitForTimeout(3000);
        await general.clickElement(this.homeoption);
    }
    async versions() {
        var buildversion = await general.getText(this.version);
        return buildversion;


    }

}