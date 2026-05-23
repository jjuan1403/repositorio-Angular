import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactosService {

  private apiUrl = 'https://localhost:7247/contactos';

  constructor(private http: HttpClient) { }

    getContactos(): Observable<any[]> {
    const headers = new HttpHeaders({
      'x-api-key': '123456'
    });

    return this.http.get<any[]>(this.apiUrl, { headers });
  }
}
