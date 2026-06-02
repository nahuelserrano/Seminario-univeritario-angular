import { Component, OnInit } from '@angular/core';
import { GuitarCartService } from '../guitar-cart.service';
import { Guitar } from '../guitar-list/guitar';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  shopList: Guitar[] = [];
  constructor(private cart: GuitarCartService) {
    this.cart.shopList.subscribe(c => this.shopList = c);
  }



  ngOnInit(): void {
    // Initialization logic for the cart component
  }

  deleteGuitar(guitar: Guitar): void {
    this.cart.deleteGuitar(guitar);    
}
}