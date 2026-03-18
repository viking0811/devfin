export interface GPAYRegister {
    merchant_code: string,
    account_name: string,
    map_id: string,
    map_type: string,
    account_type: string,
    bank_code: string,
    max_amount:number,
    min_amount:number,
    equal_amount:number,
    customer_address: string,
    signature: string
  }