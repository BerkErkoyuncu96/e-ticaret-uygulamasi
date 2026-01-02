import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { AppComponent } from '../../../app.component';
import {MatListModule} from '@angular/material/list';

@NgModule({
  imports: [
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    RouterModule,
    CommonModule,
    MatListModule
  ],
  exports: [
    HeaderComponent,
    SidebarComponent,
    FooterComponent
  ]

})
export class ComponentsModule { }
