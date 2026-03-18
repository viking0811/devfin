export interface ITCompareForm {
  LoaiSanPham: string
  // NCC: string,
  // Goi: string,
  Tuoi: number | string
  KhoangGia: number | string
  GioiTinh: string
}

export interface ITCompareRespon {
  name: string
  meta: string
  logo: string
  thumb: string
  minFee: string
  maxFee: string
  duration: string
  policy: string
  company: string
}

export interface ITCompareProd {
  id: number
  loaiSanPham: string
  name: string
  metaTitle: string
  image: string
  ncc: string | null
  quyenLoi: any
  chiTra: any
}

export interface ITCompareTuoi {
  id: number
  value: string
  label: string
}

export interface ITCompareGoi {
  // id: number,
  goi: string
  ten: string
}

export interface ITCompareNcc {
  // id: number,
  ncc: string
}

export interface ITKhoangGia {
  id: number
  ten: string
}

export interface ITComparePolicies {
  quyenLoi: string
}

export interface ITComparePackPolicy {
  ncc?: string
  quyenLoi: string
  chiTra: number
}

export interface ITCompareKhoangGia {
  id: number
  category: string
  loaiSanPham: string
  name: string
  metaTitle: string
  image: string
  ncc: string
  goi: string
  tenGoi: string
  tuoi: number
  phi: number
  gia: string
  quyen: string[]
  chiTra: string[]
  quyenLoi: ITComparePackPolicy[]
}

export interface ITCompareFilter {
  orderbyphi: string
  limit: number
  ncc: string
  goi: string
  pageNumber: number
  pageSize: number
}
