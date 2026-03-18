export interface ITUngThuFee {
  name: string,
  identify: string,
  phone: string,
  email: string,
  birthday: string | Date,
  gender: string,
  city: number,
  district: number,
  address: string,
  mqhvoinguoimua: string,
  goibaohiem: string,
  thoihanbaohiem: string,
  ngaY_HL: string | Date,
  ngaY_KT: string | Date,
  tennguoithuhuong: string,
  cccdnguoithuhuong: string,
  phibaohiem: string,
  tongphi: number
}
export interface ITUngThuBill {
  launcher: string,
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}
