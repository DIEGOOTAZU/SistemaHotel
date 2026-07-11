import { CommonModule } from '@angular/common';

import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  finalize,
  timeout
} from 'rxjs';

import { Habitacion } from '../../models/habitacion';
import { Reserva } from '../../models/reserva';

import { HabitacionService } from '../../services/habitacion.service';
import { ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-formulario-reserva',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './formulario-reserva.component.html',
  styleUrl: './formulario-reserva.component.css'
})
export class FormularioReservaComponent implements OnInit {

  habitacionesDisponibles: Habitacion[] = [];

  cargandoHabitaciones = false;
  guardando = false;
  mensajeError = '';

  formulario;

  constructor(
    private formBuilder: FormBuilder,
    private habitacionService: HabitacionService,
    private reservaService: ReservaService,
    private router: Router,
    private changeDetector: ChangeDetectorRef
  ) {
    this.formulario = this.formBuilder.nonNullable.group({
      nombreCliente: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      dniCliente: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{8}$/)
        ]
      ],

      fechaEntrada: [
        '',
        Validators.required
      ],

      fechaSalida: [
        '',
        Validators.required
      ],

      idHabitacion: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ]
    });
  }

  ngOnInit(): void {
    this.cargarHabitacionesDisponibles();
  }

  cargarHabitacionesDisponibles(): void {
    this.cargandoHabitaciones = true;
    this.mensajeError = '';

    this.habitacionService
      .listar()
      .pipe(
        timeout(8000),

        finalize(() => {
          this.cargandoHabitaciones = false;
          this.changeDetector.markForCheck();
        })
      )
      .subscribe({
        next: (habitaciones) => {
          this.habitacionesDisponibles =
            habitaciones.filter(
              habitacion =>
                habitacion.estadoHabitacion
            );

          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al cargar habitaciones:',
            error
          );

          this.mensajeError =
            'No se pudieron cargar las habitaciones disponibles.';

          this.changeDetector.markForCheck();
        }
      });
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const fechaEntrada =
      this.formulario.controls.fechaEntrada.value;

    const fechaSalida =
      this.formulario.controls.fechaSalida.value;

    if (fechaSalida <= fechaEntrada) {
      this.mensajeError =
        'La fecha de salida debe ser posterior a la fecha de entrada.';

      this.changeDetector.markForCheck();
      return;
    }

    const reserva: Reserva = {
      nombreCliente:
        this.formulario.controls.nombreCliente.value.trim(),

      dniCliente:
        this.formulario.controls.dniCliente.value,

      fechaEntrada,

      fechaSalida,

      idHabitacion:
        this.formulario.controls.idHabitacion.value
    };

    this.guardando = true;
    this.mensajeError = '';

    this.reservaService
      .registrar(reserva)
      .pipe(
        timeout(8000),

        finalize(() => {
          this.guardando = false;
          this.changeDetector.markForCheck();
        })
      )
      .subscribe({
        next: () => {
          this.router.navigate(['/reservas']);
        },

        error: (error) => {
          console.error(
            'Error al registrar reserva:',
            error
          );

          if (error.status === 409) {
            this.mensajeError =
              'La habitación seleccionada ya se encuentra ocupada.';
          } else {
            this.mensajeError =
              'No se pudo registrar la reserva.';
          }

          this.changeDetector.markForCheck();
        }
      });
  }
}