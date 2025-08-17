import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface ContactData {
  _id:string,
  email:string,
  phone:string
}

@Injectable({
  providedIn: 'root'
})
export class ContactService   {
  private apiUrl = 'http://localhost:3000/api/contact'
  constructor(private http: HttpClient){}
  getContact():Observable<ContactData>{
    return this.http.get<ContactData>(this.apiUrl)
  }
  updateContact(id:string, data:Partial<ContactData>):Observable<ContactData>{
    return this.http.put<ContactData>(`${this.apiUrl}/${id}`,data)
  }

}
