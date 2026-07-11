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
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { timeout } from 'rxjs';

import { Habitacion } from '../../models/habitacion';
import { HabitacionService } from '../../services/habitacion.service';

@Component({
  selector: 'app-formulario-habitacion',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './formulario-habitacion.component.html',
  styleUrl: './formulario-habitacion.component.css'
})
export class FormularioHabitacionComponent implements OnInit {

  guardando = false;
  cargandoDatos = false;
  mensajeError = '';

  modoEdicion = false;
  idHabitacion: number | null = null;

  formulario;

  constructor(
    private formBuilder: FormBuilder,
    private habitacionService: HabitacionService,
    private router: Router,
    private route: ActivatedRoute,
    private changeDetector: ChangeDetectorRef
  ) {
    this.formulario = this.formBuilder.nonNullable.group({
      numeroHabitacion: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      tipoHabitacion: [
        '',
        Validators.required
      ],

      pisoHabitacion: [
        1,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      precioHabitacion: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      estadoHabitacion: [
        true,
        Validators.required
      ]
    });
  }

  ngOnInit(): void {
    const parametroId =
      this.route.snapshot.paramMap.get('id');

    if (parametroId !== null) {
      const idConvertido = Number(parametroId);

      if (!Number.isNaN(idConvertido)) {
        this.modoEdicion = true;
        this.idHabitacion = idConvertido;
        this.cargarHabitacion();
      }
    }
  }

  cargarHabitacion(): void {
    if (this.idHabitacion === null) {
      return;
    }

    this.cargandoDatos = true;
    this.mensajeError = '';

    this.habitacionService
      .buscarPorId(this.idHabitacion)
      .pipe(timeout(8000))
      .subscribe({
        next: (habitacion) => {
          this.formulario.patchValue({
            numeroHabitacion:
              habitacion.numeroHabitacion,

            tipoHabitacion:
              habitacion.tipoHabitacion,

            pisoHabitacion:
              habitacion.pisoHabitacion,

            precioHabitacion:
              habitacion.precioHabitacion,

            estadoHabitacion:
              habitacion.estadoHabitacion
          });

          this.cargandoDatos = false;
          this.changeDetector.markForCheck();
        },

        error: (error) => {
          console.error(
            'Error al cargar la habitación:',
            error
          );

          this.cargandoDatos = false;
          this.mensajeError =
            'No se pudieron cargar los datos de la habitación.';

          this.changeDetector.markForCheck();
        }
      });
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const habitacion: Habitacion = {
      idHabitacion:
        this.idHabitacion ?? undefined,

      numeroHabitacion:
        this.formulario.controls
          .numeroHabitacion.value,

      tipoHabitacion:
        this.formulario.controls
          .tipoHabitacion.value,

      pisoHabitacion:
        this.formulario.controls
          .pisoHabitacion.value,

      precioHabitacion:
        this.formulario.controls
          .precioHabitacion.value,

      estadoHabitacion:
        this.formulario.controls
          .estadoHabitacion.value
    };

    this.guardando = true;
    this.mensajeError = '';

    const solicitud = this.modoEdicion
      ? this.habitacionService.modificar(habitacion)
      : this.habitacionService.registrar(habitacion);

    solicitud
      .pipe(timeout(8000))
      .subscribe({
        next: () => {
          this.guardando = false;
          this.router.navigate(['/habitaciones']);
        },

        error: (error) => {
          console.error(
            'Error al guardar la habitación:',
            error
          );

          this.guardando = false;

          this.mensajeError = this.modoEdicion
            ? 'No se pudo modificar la habitación.'
            : 'No se pudo registrar la habitación.';

          this.changeDetector.markForCheck();
        }
      });
  }
}