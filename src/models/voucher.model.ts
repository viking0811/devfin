export interface ITVoucher {
  id: number,
  status: boolean,
  loaiVoucher: string,
  maVoucher: string,
  phanTram: number,
}

export interface ITVouchers {
  id: number,
  loaiVoucher: string,
  maVoucher: string,
  phanTram: number | null,
}
