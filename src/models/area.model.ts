export interface ITArea{
  id: number,
  title: string,
  slug: string
}
export interface ITDistrict{
  id: number,
  id_tinh: number,
  title: string,
  slug: string
}
export interface ITWards{
  id: number,
  id_huyen: number,
  id_tinh: number,
  title: string,
  slug: string
}
