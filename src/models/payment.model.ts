export interface ITPayment {
  tongThanhToan: string,
  ipKhachHang: string,
  magioithieu: string,
  user_Code: string,
  idDangKy?: string,
  iddangky?: string,
  hoten?: string,
  ngaysinh?: string,
  ngaytao?: string,
  diachi?: string,
  sodienthoai?: string,
  cccd?: string,
  email?: string,
  sanPham?: string,
  thietBi?: string,
  loaibaohiem?: string,
  goibaohiem?: string,
  thoihan?: string,
  tongphi?: string,
  hinhthucthanhtoan?: string,
  thoigianthanhtoan?: string,
  trangthai?: string,
  moiquanhe?: string,
  gioitinh?: string,
}

export interface ITPaymentUrl {
  idDangKy: string
  paymentUrl: string
}

export interface ITPaymentConfirm {
  webview: string,
  userCode?: string,
  vnp_Amount: string,
  vnp_BankCode: string,
  vnp_BankTranNo: string,
  vnp_CardType: string,
  vnp_OrderInfo: string,
  vnp_PayDate: string,
  vnp_ResponseCode: string,
  vnp_TmnCode: string,
  vnp_TransactionNo: string,
  vnp_TxnRef: string,
  vnp_SecureHashType: string,
  vnp_SecureHash: string
}

export interface ITPaymentRespon {
  status: boolean,
  message: string,
  maHoaDon: string,
  maGiaoDich: string,
  email: string,
  soDienThoai: string,
  tongTien: string,
  magioithieu: string,
}
