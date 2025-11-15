import { Injectable } from '@angular/core';
import { TipInput, TipResult } from './models';

@Injectable({ providedIn: 'root' })
export class TipService {
  private _input: TipInput = { serviceCost: 0, quality: 'okay', roundUp: false };
  private _result: TipResult = { tipAmount: 0, totalAmount: 0 };

  private readonly rates: Record<TipInput['quality'], number> = {
    okay: 0.15, good: 0.18, excellent: 0.20
  };

  setInput(v: TipInput) { this._input = { ...v }; this.calc(); }
  getInput(): TipInput { return { ...this._input }; }
  getResult(): TipResult { return { ...this._result }; }

  private calc() {
    const { serviceCost, quality, roundUp } = this._input;
    const rate = this.rates[quality];
    let tip = serviceCost * rate;
    if (roundUp) tip = Math.ceil(tip);
    this._result = { tipAmount: +tip.toFixed(2), totalAmount: +(serviceCost + tip).toFixed(2) };
  }
}
