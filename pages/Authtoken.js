exports.Authtoken = class Authtoken{

    constructor(data){


        this.sgid = data.sgid
        this.password = data.password
        this.Lang = data.Lang
        this.LoginType = data.LoginType
        this.Domain = data.data    
    }
    async Authtoken(){
            await this.data.Authtoken();

    }


    
}