import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { ITCart } from '@models/cart.model';
import { catchError, Observable, of, switchMap } from 'rxjs';
import { API_PATH } from 'src/utils/constant';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(
    private _http: HttpClient,
  ) { }

  getContracts(pageNumber?: number, pageSize?: number, trangthaithanhtoan?: string): Observable<ITCart[]> {
    let params =''
    if (pageNumber && pageSize) {
      params = `?pageNumber=${pageNumber}&pageSize=${pageSize}&trangthaithanhtoan=${trangthaithanhtoan}`
    }

    return this._http.get(`${environment.apiURL}${API_PATH.CONTRACT}${params}`)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

  postContract(data: ITCart): Observable<ITCart> {
    return this._http.post(`${environment.apiURL}${API_PATH.CONTRACT}`, data)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

  getContractbyID(id: number): Observable<ITCart> {
    return this._http.get(`${environment.apiURL}${API_PATH.CONTRACT}/${id}`)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

  putContract(id: number, data: ITCart): Observable<ITCart> {
    return this._http.put(`${environment.apiURL}${API_PATH.CONTRACT}/${id}`, data)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

  deleteContract(id: number): Observable<ITCart> {
    return this._http.delete(`${environment.apiURL}${API_PATH.CONTRACT}/${id}`)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

  getContractPersonsListbyID(id: number): Observable<any> {
    return this._http.get(`${environment.apiURL}${API_PATH.NGUOI_DS}/${id}`)
    .pipe(catchError((error) => {
      return of(error);
    }), switchMap((response) => {
      return of(response);
    }));
  }

  getContractPages(pageSize: number): Observable<any> {
    return this._http.get(`${environment.apiURL}${API_PATH.CONTRACT_PAGE_NUMBERS}?pageSize=${pageSize}`)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

  getBSHCarContract(id: number): Observable<any> {
    return this._http.get(`${environment.apiURL}${API_PATH.BSHCar_CONTRACT}/${id}`)
      .pipe(catchError((error) => {
        return of(error);
      }), switchMap((response) => {
        return of(response);
      }));
  }

}
