import { request } from '@playwright/test';

export class ApiUtils
{

    constructor(apiContext)
    {
        this.apiContext =apiContext; 
        
    }

    async getToken(loginPayLoad)
     {
        const loginResponse =  await  this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayLoad
         } )//200,201,
        const loginResponseJson = await loginResponse.json();
        const token =loginResponseJson.token;
        console.log(token);
        this.token=token;
        return token;

    }

    async createOrder(token,orderPayLoad)
    {
        let response = {};
       response.token = await token;
    const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
   {
    data : orderPayLoad,
    headers:{
                'Authorization' :response.token,
                'Content-Type'  : 'application/json'
            },

   })
   const orderResponseJson =await orderResponse.json();
   console.log(orderResponseJson);
  const orderId = orderResponseJson.orders[0];
   response.orderId = orderId;

   return orderId;
}

}

export default ApiUtils;




