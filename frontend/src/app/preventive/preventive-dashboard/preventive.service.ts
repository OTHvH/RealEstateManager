import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Preventive } from './preventive.model';

@Injectable({
  providedIn: 'root'
})
export class PreventiveService {
  private apiUrl2 = 'http://127.0.0.1:5000/preventivo';
  private apiUrl3 = 'http://127.0.0.1:5000/add_preventivo';


  preventiveRequest(criteria: { n_rooms: string, sup: string, age: string, range: string }): Observable<Preventive[]> {
    return this.http.post<Preventive[]>(this.apiUrl2, criteria);
  }

  preventiveSaving(arrayImmobili: any[], fiscalCode: string): Observable<any> {
    const data = this.getCurrentDateTime();
    const requestBody = {
      immobili: arrayImmobili,
      data: data,
      fiscalCode: fiscalCode
    };
    return this.http.post<any>(this.apiUrl3, requestBody).pipe(
      catchError((error: any) => {
        console.error('An error occurred:', error);
        return throwError('Something went wrong. Please try again later.');
      })
    );
  }

  getCurrentDateTime(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');

    return `${seconds}-${minutes}-${hours}-${day}-${month}-${year}`;
  }

  private apiUrl = 'http://localhost:9999/api/preventives';
  private apiUrl4 = 'http://localhost:9999/api';

  constructor(private http: HttpClient) { }

  getPreventives(): Observable<Preventive[]> {
    return this.http.get<Preventive[]>(this.apiUrl);
  }

  addPreventive(preventive: Preventive): Observable<Preventive> {
    return this.http.post<Preventive>(this.apiUrl, preventive);
  }

  updatePreventive(preventive: Preventive): Observable<Preventive> {
    return this.http.put<Preventive>(this.apiUrl, preventive);
  }

  deletePreventive(id: any): Observable<Preventive> {
    return this.http.delete<Preventive>(this.apiUrl, { params: id });
  }

  deleteAllPreventives(): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteAll`);
  }

  // Metodo per ottenere i clienti
  getClients(): Observable<{ fiscalCode: string, name: string, surname: string }[]> {
    return this.http.get<{ fiscalCode: string, name: string, surname: string }[]>(`${this.apiUrl4}/clients`);
  }
}
