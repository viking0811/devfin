export interface ITNhaTuNhanFee {
  loainha: boolean
  house_address: string,
  sonamdaSD: string,
  ngaY_HL: string | Date,
  ngaY_KT: string | Date,
  mucvenha: string,
  muacvetaisan: string,
  morong1: boolean,
  morong2: boolean,
  cccd: string,
  sdt: string,
  ten: string,
  address: string,
  ngaysinh: string | Date,
  email: string,
}

export interface ITNhaTuNhanBill {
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
