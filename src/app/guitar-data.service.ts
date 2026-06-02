import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Guitar } from './guitar-list/guitar';
const API_URL = 'https://6a1f529eb79eec0d6cf0a6b0.mockapi.io/api/guitarras/guitars';
@Injectable({
  providedIn: 'root'
})
export class GuitarDataService {

  constructor(private http: HttpClient) { }


  public getGuitars() : Observable<Guitar[]>{
    return this.http.get<Guitar[]>(API_URL).pipe(tap((guitars: Guitar[]) => {
     guitars.forEach(guitar => {
      guitar.quantity = 0;
    });
    }));
  }
}
