import { Injectable } from '@angular/core';
import { Guitar } from './guitar-list/guitar';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GuitarCartService {
  private _shopList: Guitar[] = [];
  shopList:BehaviorSubject<Guitar[]> = new BehaviorSubject<Guitar[]>(this._shopList);
  constructor() { }

  addToCart(guitar: Guitar) {
    console.log(`Agregando ${guitar.name} al carrito`);
    let item: Guitar | undefined = this._shopList.find((g) => g.name == guitar.name);
    if (item) {
      item.quantity += guitar.quantity;
    } else {
      this._shopList.push({... guitar});
    }
    this.shopList.next(this._shopList);
  }

  deleteGuitar(guitar: Guitar) {
    console.log(`Eliminando ${guitar.name} del carrito`);
    let item: Guitar | undefined = this._shopList.find((g) => g.name == guitar.name);
    if (item) {
      this._shopList.splice(this._shopList.indexOf(item), 1);
    }
    this.shopList.next(this._shopList);
  }
}
