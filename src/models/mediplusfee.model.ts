export interface ITMediplusFee {
  ngaY_HL: string,
  ngaY_KT: string,
  muc: string,
  han: string
}

export interface ITMediplusBill {
  nv: string,
  kieU_HD: string,
  ttoan: string | number,
  giamtl: string,
  sO_DT: string,
  dbh: string,
  nguoI_DS: ITDanhSach[],
  nG_HUONG: string,
  lkh: string,
  ten: string,
  cmt: string,
  files: any,
  nG_SINH: string,
  gioi: string,
  mobi: string,
  email: string,
  dchi: string,
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}

export interface ITDanhSach {
  dS_TEN: string,
  dS_CMT: string,
  dS_NG_SINH: string,
  dS_GIOI: string,
  dS_MOBI: string,
  dS_EMAIL: string,
}
