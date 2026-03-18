export interface ITViCongDongFee {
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
  ngaY_HL: string,
  tennguoithuhuong: string,
  cccdnguoithuhuong: string,
  phibaohiem: string,
  tongphi: number
}

export interface ITVCDBill {
  people: string,
  duration: string,
  respon: string,
  protector: string,
  identify: string,
  name: string,
  gender: string,
  phone: string,
  birthday: string,
  email: string,
  address: string,
  launcher: string,
  isCorp: boolean,
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}
