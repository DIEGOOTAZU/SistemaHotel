import { CommonModule } from '@angular/common';

import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { forkJoin, timeout } from 'rxjs';

import { Habitacion } from '../../models/habitacion';
import { Reserva } from '../../models/reserva';

import { HabitacionService } from '../../services/habitacion.service';
import { ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements OnInit {

  habitaciones: Habitacion[] = [];
  reservas: Reserva[] = [];

  cargando = false;
  mensajeError = '';

  constructor(
    private habitacionService: HabitacionService,
    private reservaService: ReservaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando = true;
    this.mensajeError = '';

    forkJoin({
      habitaciones: this.habitacionService.listar(),
      reservas: this.reservaService.listar()
    })
      .pipe(timeout(8000))
      .subscribe({
        next: (respuesta) => {
          this.habitaciones = respuesta.habitaciones;
          this.reservas = respuesta.reservas;

          this.cargando = false;
          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al cargar el dashboard:',
            error
          );

          this.cargando = false;
          this.mensajeError =
            'No se pudo cargar la información del sistema.';

          this.changeDetector.markForCheck();
        }
      });
  }

  get totalHabitaciones(): number {
    return this.habitaciones.length;
  }

  get habitacionesDisponibles(): number {
    return this.habitaciones.filter(
      habitacion => habitacion.estadoHabitacion
    ).length;
  }

  get habitacionesOcupadas(): number {
    return this.habitaciones.filter(
      habitacion => !habitacion.estadoHabitacion
    ).length;
  }

  get totalReservas(): number {
    return this.reservas.length;
  }
}