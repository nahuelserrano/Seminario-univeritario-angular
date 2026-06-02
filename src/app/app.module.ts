import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GuitarListComponent } from './guitar-list/guitar-list.component';
import { GuitarStoreComponent } from './guitar-store/guitar-store.component';
import { CartComponent } from './cart/cart.component';
import { GuitarAboutComponent } from './guitar-about/guitar-about.component';
import { InputNumberComponent } from './input-number/input-number.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    GuitarListComponent,
    GuitarStoreComponent,
    CartComponent,
    GuitarAboutComponent,
    InputNumberComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,

  ],
  providers: [
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptorsFromDi())

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
