import { CommonModule } from '@angular/common';

import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  finalize,
  forkJoin,
  timeout
} from 'rxjs';

import { Reserva } from '../../models/reserva';
import { Habitacion } from '../../models/habitacion';

import { ReservaService } from '../../services/reserva.service';
import { HabitacionService } from '../../services/habitacion.service';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './reservas.component.html',
  styleUrl: './reservas.component.css'
})
export class ReservasComponent implements OnInit {

  reservas: Reserva[] = [];
  habitaciones: Habitacion[] = [];

  cargando = false;
  eliminandoId: number | null = null;

  mensajeError = '';
  mensajeExito = '';

  constructor(
    private reservaService: ReservaService,
    private habitacionService: HabitacionService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando = true;
    this.mensajeError = '';
    this.mensajeExito = '';

    forkJoin({
      reservas: this.reservaService.listar(),
      habitaciones: this.habitacionService.listar()
    })
      .pipe(timeout(8000))
      .subscribe({
        next: (respuesta) => {
          this.reservas = respuesta.reservas;
          this.habitaciones = respuesta.habitaciones;

          this.cargando = false;
          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al cargar reservas:',
            error
          );

          this.cargando = false;
          this.mensajeError =
            'No se pudieron cargar las reservas.';

          this.changeDetector.markForCheck();
        }
      });
  }

  obtenerHabitacion(idHabitacion: number): string {
    const habitacion = this.habitaciones.find(
      elemento =>
        elemento.idHabitacion === idHabitacion
    );

    if (!habitacion) {
      return `Habitación ID ${idHabitacion}`;
    }

    return `${habitacion.numeroHabitacion} - ${habitacion.tipoHabitacion}`;
  }

  formatearFecha(fecha: string): string {
    if (!fecha) {
      return '';
    }

    const partes = fecha.split('-');

    if (partes.length !== 3) {
      return fecha;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  eliminarReserva(reserva: Reserva): void {
    const id = reserva.idReserva;

    if (id === undefined || id === null) {
      return;
    }

    const confirmado = window.confirm(
      `¿Seguro que deseas eliminar la reserva de ${reserva.nombreCliente}?`
    );

    if (!confirmado) {
      return;
    }

    this.eliminandoId = id;
    this.mensajeError = '';
    this.mensajeExito = '';

    this.reservaService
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
          this.reservas = this.reservas.filter(
            reservaActual =>
              reservaActual.idReserva !== id
          );

          const habitacion =
            this.habitaciones.find(
              elemento =>
                elemento.idHabitacion ===
                reserva.idHabitacion
            );

          if (habitacion) {
            habitacion.estadoHabitacion = true;
          }

          this.mensajeExito =
            'La reserva fue eliminada correctamente. La habitación volvió a estar disponible.';

          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al eliminar la reserva:',
            error
          );

          this.mensajeError =
            'No se pudo eliminar la reserva.';

          this.changeDetector.markForCheck();
        }
      });
  }
}