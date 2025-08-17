import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface aboutData {
  _id: string;
  desc: string;
  services: string[];
  cv: string;
  edu: { degree: string; institution: string; year: string }[];

}

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:3000/api/about';

  getAbout(): Observable<aboutData[]> {
    return this.http.get<aboutData[]>(this.apiUrl);
  }

  updateAbout(id: string, data: Partial<aboutData>): Observable<aboutData> {
    return this.http.put<aboutData>(`${this.apiUrl}/${id}`, data);
  }
}
