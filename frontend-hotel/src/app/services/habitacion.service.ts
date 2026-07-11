import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Habitacion } from '../models/habitacion';

@Injectable({
  providedIn: 'root'
})
export class HabitacionService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/habitaciones-untels';

  listar(): Observable<Habitacion[]> {
    return this.http.get<Habitacion[]>(
      `${this.apiUrl}/listar-habitaciones`
    );
  }

  buscarPorId(id: number): Observable<Habitacion> {
    return this.http.get<Habitacion>(
      `${this.apiUrl}/listar-id/${id}`
    );
  }

  registrar(habitacion: Habitacion): Observable<unknown> {
    return this.http.post(
      `${this.apiUrl}/registrar`,
      habitacion
    );
  }

  modificar(habitacion: Habitacion): Observable<unknown> {
    return this.http.put(
      `${this.apiUrl}/modificar`,
      habitacion
    );
  }

  eliminar(id: number): Observable<unknown> {
    return this.http.delete(
      `${this.apiUrl}/eliminar/${id}`
    );
  }
}