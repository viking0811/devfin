export interface ITBaoHiemSucKhoeFee {
  dtac_key: string
  nsd: string
  so_id_vbi: string
  so_id_dtac: string
  nv: string
  ten: string
  dchi: string
  ngaysinh: string
  gioi_tinh: string
  cmt: string
  cmt_ngay_cap: string
  cmt_noi_cap: string
  d_thoai: string
  email: string
  dai_dien: string
  cvu_dai_dien: string
  ctrinh: string
  trang_thai: string
  phi_bh: string
  signature: string
  gcns: ITGCNS[]
}

export interface ITBHSKBill {
  ng_huong1_ten: string
  ng_huong1_dchi: string
  ng_huong2_ten: string
  ng_huong2_dchi: string
  hd_tin_dung: string
  tien_vay: string
  thoi_han_vay: string
  kieu_phi: string
  mst: string
  dai_dien: string
  cvu_dai_dien: string
  ctrinh: string
  noi_di: string
  noi_den: string
  khu_vuc: string
  trang_thai_tt: string
  hinh_thuc_tt: string
  signature: string
  GCNS: ITGCNS[]
  ttoan: string | number
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}

export interface ITGCNS {
  so_id_dt_dtac: string
  goi_bh: string
  ten: string
  dchi: string
  ngay_sinh: string
  gioi_tinh: string
  cmt: string
  cmt_ngay_cap: string
  cmt_noi_cap: string
  d_thoai: string
  email: string
  ngay_hl: string
  ngay_kt: string
  moi_qh: string
  dkbs: string
}

export interface ITVBICareForm {
  dtac_key: string
  nsd: string
  so_id_vbi: string
  so_id_dtac: string
  nv: string
  ten: string
  dchi: string
  ngaysinh: string
  nG_SINH: string
  gioi_tinh: string
  gioi: string
  cmt: string
  cmt_ngay_cap: string
  cmt_noi_cap: string
  mobi: string
  d_thoai: string
  email: string
  dai_dien: string
  cvu_dai_dien: string
  ctrinh: string
  trang_thai: string
  phi_bh: string
  signature: string
  GCNS: ITGCNS[]
  ttoan: string | number
  nguoiGioiThieu: string
  tensanpham: string
  goisanpham?: string
  thoihan: string
  iddangky: string
  magioithieu: string
  moiquanhe: string
  user_Code: string
}
