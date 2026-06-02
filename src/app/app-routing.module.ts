import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GuitarStoreComponent } from './guitar-store/guitar-store.component';
import { GuitarAboutComponent } from './guitar-about/guitar-about.component';

const routes: Routes = [
  {path:'',redirectTo:'guitars', pathMatch:'full'},
  {path: 'guitars', component: GuitarStoreComponent},
  {path: 'about' , component: GuitarAboutComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
