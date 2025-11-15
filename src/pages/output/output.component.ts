import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';    // (unused now, but safe to keep/remove)
import { MatButtonModule } from '@angular/material/button';// (unused)
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { TipService } from '../../shared/tip.service';
import { TipInput, TipResult } from '../../shared/models';

@Component({
  selector: 'app-output',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],   // << just these are needed
  templateUrl: './output.component.html',
  styleUrls: ['./output.component.css']
})
export class OutputComponent {
  input!: TipInput;
  result!: TipResult;
  constructor(private tip: TipService, private router: Router) {
    this.input = this.tip.getInput();
    this.result = this.tip.getResult();
  }
}
