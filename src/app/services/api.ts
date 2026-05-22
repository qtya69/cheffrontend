// src/app/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Chef, Booking } from '../models/chef';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private firebaseUrL = 'https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json';
  private laravelUrl = 'http://localhost:8000/api/berlesek';

  constructor(private http: HttpClient) {}

  getChefs(): Observable<Chef[]> {
    return this.http.get<any>(this.firebaseUrL).pipe(
      map(data => {
        if (data && !Array.isArray(data)) {
          return Object.keys(data).map(key => ({ ...data[key] }));
        }
        return data || [];
      })
    );
  }

  saveBooking(booking: Booking): Observable<any> {
    return this.http.post(this.laravelUrl, booking);
  }
}