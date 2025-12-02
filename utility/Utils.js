const { test, request, expect } = require('@playwright/test');
import { _Response } from '../utility/Response';
require('dotenv').config();
class Utils{
        apicontext;
        requestBody_Login;

        constructor(apicontext, requestBody_Login){
                this.apicontext = apicontext;
                this.requestBody_Login = requestBody_Login;

        }

        async getAccessTokenForLogin(){
                console.log('this.requestBody_Login');
                console.log('this.requestBody_Login');
                const response_login = await this.apicontext.post(
                    baseURL + '/api/users?page=2', {

                        data: this.requestBody_Login
                    }

                    



        )
        expect(response_login.ok).toBeTruthy();

        const response_login_json = await response_login.json();

        const api_login_token = await response_login_json.TOKEN;
        console.log('api_login_token: ' + api_login_token);

        return api_login_token;

        }


}




test('GET Request - Response Status', async ({ baseURL }) => {
    const response = await request.post(baseURL + '/api/Login/ValidateLDAP', {
        data : {


            Sgid:'XXXXXX',
            Password:'XXXXXX',
            Lang:'E',
            LoginType:'XXXXXX',
            Domain:""

        },

    });

   //const token = response.get('refreshtoken');
        //jsonString

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    console.log(await response.json());
})

const GetPositiveResponse = async (endpoint) => {
    //declaring context
    const context = await request.newContext({
        baseURL: process.env.baseURL,
        extraHTTPHeaders: {
            
            'Accept': 'application/json',
            // Add authorization token to all requests
            'Authorization': `${process.env.TOKEN}`,
            //'process.env.Token':  body.data.access_token
        },
    });
    const response = await context.get(`/${endpoint}`);
    expect(response.status()).toBe(_Response.getPositive);
    //expect(response.status()).toBeWithinRange(200,300);
    //expect.soft(response.statusText()).not.toBe("Error");
    //expect.soft(response.ok()).toBeTruthy();
    //expect.soft(response.status()).toBeGreaterThanOrEqual(200)
    const res = await response.json();
    return res;
    
}
const PostPositiveResponse = async ( endpoint, payload ) => {

    const context = await request.newContext({
        baseURL: process.env.baseURL,
    });
    const response = await context.post(`/${endpoint}`, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.postPositive);
    expect(response.status()).toBeWithinRange(200, 500);
    expect(response.status()).toBeLessThanOrEqual(200);
    //expect.soft(response.statusText()).not.toBe("Error");;
    //expect.soft(response.ok()).toBeTruthy();
    //expect.soft(response.status()).toBeGreaterThanOrEqual(200)
    const res = await response.json();
    return res;
}

const PutPositiveResponse = async (endpoint, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.put(`/${endpoint}`, {
        headers: {
            'Accept': 'application/json',
            // Add GitHub personal access token.
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.putPositive);
    expect(response.status()).toBeWithinRange(200, 300);
    expect.soft(response.statusText()).not.toBe("Error");;
    expect.soft(response.ok()).toBeTruthy();

    expect.soft(response.status()).toBe(200);
    expect.soft(response.status()).toBeGreaterThanOrEqual(200)
    const res = await response.json();
    return res;
}

const PatchPositiveResponse = async (element, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.patch(`/${element}`, {
        headers: {
            'Accept': 'application/json',
            // Add GitHub personal access token.
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.patchPositive);
    expect(response.status()).toBeWithinRange(200, 300);
    expect.soft(response.statusText()).not.toBe("Error");;
    expect.soft(response.ok()).toBeTruthy();
    expect.soft(response.status()).toBeGreaterThanOrEqual(200)
    const res = await response.json();
    return res;
}

const DeletePositiveResponse = async (element, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.delete(`/${element}`, {
        headers: {
            'Accept': 'application/json',
            // Add GitHub personal access token.
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.deletePositive);
    expect(response.status()).toBeWithinRange(200, 300);
    expect(response.statusText()).not.toBe("Error");
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBeGreaterThanOrEqual(200);
    return response;
}

const GetNegativeResponse = async (element) => {
    //declaring context
    const context = await request.newContext({
        baseURL: process.env.URL,
        extraHTTPHeaders: {
            // We set this header per GitHub guidelines.
            'Accept': 'application/json',
            // Add authorization token to all requests
            'Authorization': `${process.env.TOKEN}`,
        },
    });
    const response = await context.get(`/${element}`);
    expect(response.status()).toBe(_Response.getNegative);
    expect(response.status()).toBeWithinRange(400, 600);
    expect.soft(response.ok()).not.toBe("ok");
    expect.soft(response.ok()).toBeFalsy();
    expect.soft(response.status()).not.toEqual(200);
    expect.soft(response.status()).toBeGreaterThanOrEqual(400);
    const res = await response.json();
    return res;
}

const PostNegativeResponse = async (element, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.post(`/${element}`, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.postNegative);
    expect(response.status()).toBeWithinRange(400, 600);
    expect.soft(response.ok()).not.toBe("ok");
    expect.soft(response.ok()).toBeFalsy();
    expect.soft(response.status()).not.toEqual(200);
    expect.soft(response.status()).toBeGreaterThanOrEqual(400);
    const res = await response.json();
    return res;
}
const PutNegativeResponse = async (element, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.put(`/${element}`, {
        headers: {
            'Accept': 'application/json',
            // Add GitHub personal access token.
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.putNegative);
    expect(response.status()).toBeWithinRange(400, 600);
    expect.soft(response.ok()).not.toBe("ok");
    expect.soft(response.ok()).toBeFalsy();
    expect.soft(response.status()).not.toEqual(200);
    expect.soft(response.status()).toBeGreaterThanOrEqual(400);
    const res = await response.json();
    return res;
}

const PatchNegativeResponse = async (element, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.patch(`/${element}`, {
        headers: {
            'Accept': 'application/json',
            // Add GitHub personal access token.
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.patchNegative);
    expect(response.status()).toBeWithinRange(400, 600);
    expect.soft(response.ok()).not.toBe("ok");
    expect.soft(response.ok()).toBeFalsy();
    expect.soft(response.status()).not.toEqual(200);
    expect.soft(response.status()).toBeGreaterThanOrEqual(400);
    const res = await response.json();
    return res;
}

const DeleteNegativeResponse = async (element, payload) => {

    const context = await request.newContext({
        baseURL: process.env.URL,
    });
    const response = await context.delete(`/${element}`, {
        headers: {
            'Accept': 'application/json',
            // Add GitHub personal access token.
            'Authorization': `${process.env.TOKEN}`,
        },
        data: {
            payload
        }
    });
    expect(response.status()).toBe(_Response.deleteNegative);
    expect(response.status()).toBeWithinRange(400, 600);
    expect.soft(response.ok()).not.toBe("ok");
    expect.soft(response.ok()).toBeFalsy();
    expect.soft(response.status()).not.toEqual(200);
    expect.soft(response.status()).toBeGreaterThanOrEqual(400);
    return response;
}


module.exports = {
    GetPositiveResponse,
    PostPositiveResponse,
    PutPositiveResponse,
    PatchPositiveResponse,
    DeletePositiveResponse,
    GetNegativeResponse,
    PostNegativeResponse,
    PatchNegativeResponse,
    DeleteNegativeResponse,
    PutNegativeResponse,
};