export interface ITBHTCNVFee {
  thoihan: string
  goi: string
}

// baohieutainancanhan GIC
export interface ITBHTCNVFeeNew {
  thoihan: string
  goi: string
  canhan: string
}
// baohieutainancanhan BSH
export interface ITBHTCNVFeeBSH {
  thoihan: string
  goi: string
  canhan: boolean
  soluong: number
}

export interface ITBHTCNVBill {
  nv: string
  kieU_HD: string
  ttoan: string | number
  ten: string
  cmt: string
  files: any
  nG_SINH: string
  ngaY_HL: string
  ngaY_KT: string
  gioi: string
  mobi: string
  email: string
  dchi: string
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}
