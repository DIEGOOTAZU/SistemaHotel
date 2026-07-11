import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Reserva } from '../models/reserva';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/reservas';

  listar(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(
      `${this.apiUrl}/listar`
    );
  }

  buscarPorId(id: number): Observable<Reserva> {
    return this.http.get<Reserva>(
      `${this.apiUrl}/listar-id/${id}`
    );
  }

  registrar(reserva: Reserva): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}/registrar`,
      reserva
    );
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/eliminar/${id}`
    );
  }
}