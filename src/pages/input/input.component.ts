
import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  NonNullableFormBuilder,
  Validators
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { TipService } from '../../shared/tip.service';
import { QualityKey } from '../../shared/models';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatRadioModule, MatCheckboxModule, MatButtonModule, NgIf
  ],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css']
})
export class InputComponent {
  private fb = inject(NonNullableFormBuilder);
  private tip = inject(TipService);
  private router = inject(Router);

  qualities: { key: QualityKey; label: string }[] = [
    { key: 'okay',      label: 'Okay (15%)' },
    { key: 'good',      label: 'Good (18%)' },
    { key: 'excellent', label: 'Excellent (20%)' }
  ];

  form = this.fb.group({
    serviceCost: this.fb.control(0, { validators: [Validators.required, Validators.min(0)] }),
    quality:     this.fb.control<QualityKey>('okay', { validators: [Validators.required] }),
    roundUp:     this.fb.control(false)
  });

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.getRawValue();
    this.tip.setInput({ serviceCost: v.serviceCost, quality: v.quality, roundUp: v.roundUp });
    this.router.navigateByUrl('/output');
  }
}
