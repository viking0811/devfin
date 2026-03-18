export interface ITLogin {
  username: string
  password: string
}

export interface ITSession {
  token: string,
  role: string,
  username: string,
  ma_nv: string,
  ho_ten: string,
}

export interface ITRegister {
  hoten: string,
  so_dien_thoai: string,
  cmnd: string,
  email: string,
  mat_khau: string,
  so_dien_thoai_gioi_thieu: string
}
