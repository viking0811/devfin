import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { ITArea, ITDistrict } from '@models/area.model';
import { ITFee } from '@models/fee.model';
import { catchError, Observable, of, switchMap } from 'rxjs';
import { API_PATH } from 'src/utils/constant';
import { ApiService } from '@services/api.service'
import { ITVoucher } from '@models/voucher.model';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor(
    private _http: HttpClient,
  ) { }

  getAreas(): Observable<ITArea[]> {
    return this._http.get<ITArea[]>(environment.apiURL + API_PATH.AREA)
  }

  getDistricts(id_tinh: number): Observable<ITDistrict[]> {
    return this._http.get<ITDistrict[]>(environment.apiURL + API_PATH.AREA + `/quanhuyen/${id_tinh}`)
  }

  upload(file: any): Observable<any> {
    const formData = new FormData();
    // Store form name as "file" with file data
    formData.append("file", file);

    return this._http.post(environment.apiURL + API_PATH.UPLOAD, formData)
  }

  uploads(files: any): Observable<any> {
    return this._http.post(environment.apiURL + API_PATH.UPLOADS, files)
  }

  getIPAddress(): Observable<any> {
    return this._http.get<any>("http://api.ipify.org/?format=json")
  }

  numberWithCommas(price: any) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }

  getFee(url: string, body: any): Observable<any> {
    return this._http.post<ITFee>(`${environment.apiURL}${url}`, body)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of({
            ...response,
            strTong: response.tongphi.toString(),
            thue: this.numberWithCommas(response.thue),
            phi: this.numberWithCommas(response.phi),
            tongphi: this.numberWithCommas(response.tongphi),
          });
      }));
  }

  getDiscount(param: string, phi: string): Observable<any> {
    return this._http.get<ITVoucher>(environment.apiURL + API_PATH.DISCOUNT + `${param}`)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        const priceParsed = parseFloat(phi.replace(/,/g, ''))
        return of({
            ...response,
            save: this.numberWithCommas((priceParsed * response.phanTram) / 100),
            newTongPhi: this.numberWithCommas(priceParsed - ((priceParsed * response.phanTram) / 100)),
          });
      }));
  }

  onChangeFromDate(date: Date | string): string {
    const fromDate = new Date(date).getDate()
    const fromMonth = new Date(date).getMonth()
    const fromYear = new Date(date).getFullYear()
    return new Date(fromYear + 1, fromMonth, fromDate + 1).toISOString().substring(0, 10)
  }
  changeDateString(date: string) {
    return date.slice(6) + '-' + date.slice(3, 5) + '-' + date.slice(0, 2);
  }
  
  validDateString(date:string, isWebview:boolean){
    isWebview ? date = this.changeDateString(date) : date;
    let dateNow = new Date();
    dateNow.setHours(0);
    let dateDate = new Date(date);
    dateDate.setHours(1);
    return (dateDate >= dateNow);
  }

  validBirthdayString(date:string, isWebview:boolean){
    isWebview ? date = this.changeDateString(date) : date;
    let dateDate = new Date(date);
    dateDate.setHours(0);
    let dateNow = new Date();
    dateNow.setHours(1);
    return (dateDate <= dateNow);
  }

  validBirthday(birthday: any, isWebview:boolean): boolean {
    isWebview ? birthday = this.changeDateString(birthday) : birthday;
    const maxBirth = new Date(new Date().getFullYear()-18, new Date().getMonth(), new Date().getDate())
    let birth = new Date(birthday)
    birth.setHours(0);
    return birth <= maxBirth ? true : false
  }

  onCapitalize(value: string): string {
    if (!value) {
      return '';
    }
    return value.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

  onNumberIn(value:string):boolean {
    // Cảnh báo chứa số.
    if(value.includes('0')||value.includes('1')||value.includes('2')||value.includes('3')||value.includes('4')||value.includes('5')||value.includes('6')||value.includes('7')
    ||value.includes('8')||value.includes('9')){
      return true;
    }
    else{
      return false;
    }
  }

}
