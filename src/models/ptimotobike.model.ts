export interface ITPTIMotoFee {
  bn: string,
  tl: string,
  goi_tl: string,
  ngay_ht: number,
}

export interface ITPTIMotoForm {
  ten: string,
  phone: string,
  email: string | number,
  dchi: string,
  ma_dao: string,
  ten_dao: string,
  email_nhang: string,
  bien_xe: string,
  so_khung: string,
  so_may: any[],
  hd_khac: string,
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}
