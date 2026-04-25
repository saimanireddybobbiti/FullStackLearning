import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExampleModel } from '../models/example.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://localhost:5001/api'; // Adjust the URL as needed

  constructor(private http: HttpClient) { }

  getExamples(): Observable<ExampleModel[]> {
    return this.http.get<ExampleModel[]>(`${this.apiUrl}/examples`);
  }

  getExample(id: number): Observable<ExampleModel> {
    return this.http.get<ExampleModel>(`${this.apiUrl}/examples/${id}`);
  }

  createExample(example: ExampleModel): Observable<ExampleModel> {
    return this.http.post<ExampleModel>(`${this.apiUrl}/examples`, example);
  }

  updateExample(example: ExampleModel): Observable<ExampleModel> {
    return this.http.put<ExampleModel>(`${this.apiUrl}/examples/${example.id}`, example);
  }

  deleteExample(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/examples/${id}`);
  }
}