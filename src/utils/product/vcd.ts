import { now } from "."

export const VCD_RELATIVE = [
  {
    id: 1,
    value: 1,
    label: 'PRODUCTS.REL1',
  },
  {
    id: 2,
    value: 2,
    label: 'PRODUCTS.REL2',
  },
  {
    id: 3,
    value: 3,
    label: 'PRODUCTS.REL3',
  },
  {
    id: 4,
    value: 4,
    label: 'PRODUCTS.REL4',
  },
  {
    id: 5,
    value: 5,
    label: 'PRODUCTS.REL5',
  },
  {
    id: 6,
    value: 6,
    label: 'PRODUCTS.REL6',
  },
]

export const VCD_INSURANCE = [
  {
    id: 1,
    value: 1,
    label: 'PRODUCTS.ACARE.PACK1',
  },
  {
    id: 2,
    value: 2,
    label: 'PRODUCTS.ACARE.PACK2',
  },
  {
    id: 3,
    value: 3,
    label: 'PRODUCTS.ACARE.PACK3',
  },
]

export const VCD_DURATIONS = [
  {
    id: 1,
    value: 1,
    label: 'PRODUCTS.3_MONTH',
  },
  {
    id: 2,
    value: 2,
    label: 'PRODUCTS.6_MONTH',
  },
]

export const VCD_BILL_TEMPLATE = {
  name: '',
  identify: '',
  phone: '',
  email: '',
  birthday: '',
  gender: '',
  city: 0,
  district: 0,
  address: '',
  mqhvoinguoimua: '',
  goibaohiem: '',
  thoihanbaohiem: '',
  ngaY_HL: now,
  tennguoithuhuong: '',
  cccdnguoithuhuong: '',
  phibaohiem: '',
  tongphi: 0,
}

export const VCD_FORM_TEMPLATE = {
  people: '1',
  duration: '12',
  respon: '',
  protector: '',
  identify: '',
  name: '',
  gender: '',
  phone: '',
  birthday: '',
  email: '',
  address: '',
  launcher: '',
  isCorp: false,
  nguoiGioiThieu: '',
  tensanpham: 'Bảo hiểm VBI - Vì cộng đồng',
  goisanpham: '',
  thoihan: '',
  iddangky: '',
  magioithieu: '',
  moiquanhe: '',
  user_Code: '',
}
