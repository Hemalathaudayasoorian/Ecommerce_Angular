import { Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'qty-selector',
  imports: [MatIconButton, MatIcon],
  templateUrl: './qty-selector.html',
  styleUrl: './qty-selector.css',
})
export class QtySelector {
quantity = input(0);
qtyUpdated = output<number>();
}
