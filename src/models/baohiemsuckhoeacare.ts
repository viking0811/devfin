export interface ITACareFee {
  tuoi: number
  goi: string
  trocapnamviendotainan: boolean
  thaisan: boolean
  ngoaitru: boolean
}

export interface ITACareBill {
  nG_SINH: string
  files: any
  daidien: string
  chucvu: string
  ttoan: string | number
  nguoiGioiThieu: string
  ten: string
  lkh: string
  gioi: string
  cmt: string
  mobi: string
  email: string
  dchi: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}

export interface ITACarePassenger {
  moiquanheP: string
  tenP: string
  dchiP: string
  nG_SINHP: string
  startDate: string
  endDate: string
  idContract?: string
  gioiP: string
  mobiP: string
  cmtP: string
  emailP: string
  tenhuong: string
  cmthuong: string
  ttsk1: boolean
  ttsk2: boolean
  ttsk3: boolean
  ttsk4: boolean
  ttsk5: boolean
}
