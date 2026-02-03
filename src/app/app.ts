import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { VehiculoServices } from './services/vehiculo.services';
import { Vehiculo } from './interfaces/vehiculo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private vehiculoService = inject(VehiculoServices);
  private fb = inject(FormBuilder);

  vehiculos = signal<Vehiculo[]>([]);
  vehiculoForm: FormGroup;

  constructor() {
    this.vehiculoForm = this.fb.group({
      placa: ['', [Validators.required, this.validarPlaca.bind(this)]],
      propietario: ['', [Validators.required]],
      marca: ['', [Validators.required]],
      fabricacion: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      valor_comercial: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadVehiculos();
  }

  validarPlaca(control: any) {
    const valor = control.value;
    if (!valor) return null;
    const tieneGuion = valor.length >= 4 && valor[3] === '-';
    return tieneGuion ? null : { placaInvalida: true };
  }

  loadVehiculos(): void {
    this.vehiculoService.getVehiculos().subscribe({
      next: (data) => this.vehiculos.set(data),
      error: (err) => console.error('Error al cargar vehículos:', err)
    });
  }

  onSubmit(): void {
    if (this.vehiculoForm.valid) {
      const vehiculoData = {
        placa: this.vehiculoForm.value.placa,
        propietario: this.vehiculoForm.value.propietario,
        marca: this.vehiculoForm.value.marca,
        fabricacion: parseInt(this.vehiculoForm.value.fabricacion),
        valor_comercial: parseFloat(this.vehiculoForm.value.valor_comercial)
      };

      this.vehiculoService.createVehiculo(vehiculoData).subscribe({
        next: () => {
          this.loadVehiculos();
          this.vehiculoForm.reset();
        },
        error: (err) => {
          console.error('Error al crear vehículo:', err);
          alert(`Error: ${err.error.detail || 'Error al registrar'}`);
        }
      });
    }
  }

  isImpuestoAlto(impuesto: number): boolean {
    return impuesto > 500;
  }

  resetForm(): void {
    this.vehiculoForm.reset();
  }
}
