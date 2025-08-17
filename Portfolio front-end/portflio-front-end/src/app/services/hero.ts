import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HeroSection {
  _id: string;
  img: string;
  greet: string;
  desc: string;
}

@Injectable({
  providedIn: 'root'
})
export class Hero {
  private apiUrl = 'http://localhost:3000/api/hero';

  constructor(private http: HttpClient) {}

  getHeroSection(): Observable<HeroSection[]> {
    return this.http.get<HeroSection[]>(this.apiUrl);
  }

  updateHeroSection(id: string, data: Partial<HeroSection>): Observable<HeroSection> {
    return this.http.put<HeroSection>(`${this.apiUrl}/${id}`, data);
  }
}
