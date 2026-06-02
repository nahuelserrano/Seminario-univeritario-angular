import { Component } from '@angular/core';
import { Guitar } from './guitar';
import { GuitarCartService } from '../guitar-cart.service';
import { GuitarDataService } from '../guitar-data.service';


@Component({
  selector: 'app-guitar-list',
  standalone: false,
  templateUrl: './guitar-list.component.html',
  styleUrl: './guitar-list.component.scss'
})
export class GuitarListComponent {
  guitars: Guitar[] = [];

  constructor(private cart: GuitarCartService, private guitarDataService: GuitarDataService) {
    this.cart = cart;
  }

  ngOnInit() {
    this.guitarDataService.getGuitars().subscribe((guitars) => {
      this.guitars = guitars;
    });
  }

  addToCart(guitar: Guitar): void {
    this.cart.addToCart(guitar);
    guitar.stock -= guitar.quantity;
    guitar.quantity = 0;
}
}
