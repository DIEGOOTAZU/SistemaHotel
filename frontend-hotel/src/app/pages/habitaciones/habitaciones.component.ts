import { CommonModule } from '@angular/common';

import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { finalize, timeout } from 'rxjs';

import { Habitacion } from '../../models/habitacion';
import { HabitacionService } from '../../services/habitacion.service';

@Component({
  selector: 'app-habitaciones',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './habitaciones.component.html',
  styleUrl: './habitaciones.component.css'
})
export class HabitacionesComponent implements OnInit {

  habitaciones: Habitacion[] = [];

  cargando = false;
  eliminandoId: number | null = null;

  mensajeError = '';
  mensajeExito = '';

  constructor(
    private habitacionService: HabitacionService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarHabitaciones();
  }

  cargarHabitaciones(): void {
    this.cargando = true;
    this.mensajeError = '';
    this.mensajeExito = '';

    this.habitacionService
      .listar()
      .pipe(timeout(8000))
      .subscribe({
        next: (respuesta) => {
          this.habitaciones = respuesta;
          this.cargando = false;

          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al cargar habitaciones:',
            error
          );

          this.cargando = false;
          this.mensajeError =
            'No se pudieron cargar las habitaciones.';

          this.changeDetector.markForCheck();
        }
      });
  }

  eliminarHabitacion(
    habitacion: Habitacion
  ): void {

    const id = habitacion.idHabitacion;

    if (id === undefined || id === null) {
      return;
    }

    const confirmado = window.confirm(
      `¿Seguro que deseas eliminar la habitación número ${habitacion.numeroHabitacion}?`
    );

    if (!confirmado) {
      return;
    }

    this.eliminandoId = id;
    this.mensajeError = '';
    this.mensajeExito = '';

    this.habitacionService
      .eliminar(id)
      .pipe(
        timeout(8000),

        finalize(() => {
          this.eliminandoId = null;
          this.changeDetector.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.habitaciones =
            this.habitaciones.filter(
              habitacionActual =>
                habitacionActual.idHabitacion !== id
            );

          this.mensajeExito =
            'La habitación fue eliminada correctamente.';

          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al eliminar habitación:',
            error
          );

          this.mensajeError =
            'No se pudo eliminar la habitación. Puede estar asociada a una reserva.';

          this.changeDetector.markForCheck();
        }
      });
  }
}