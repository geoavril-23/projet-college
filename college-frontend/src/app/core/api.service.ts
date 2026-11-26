import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from './api.config';
import { ContactRequest, ContactResponse, SchoolEvent, SchoolInfo, ServiceOffer } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  getServices(): Observable<ServiceOffer[]> {
    return this.http.get<ServiceOffer[]>(`${API_URL}/services`);
  }

  getEvents(): Observable<SchoolEvent[]> {
    return this.http.get<SchoolEvent[]>(`${API_URL}/events`);
  }

  getSchoolInfo(): Observable<SchoolInfo> {
    return this.http.get<SchoolInfo>(`${API_URL}/school-info`);
  }

  sendContact(body: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(`${API_URL}/contact`, body);
  }
}
