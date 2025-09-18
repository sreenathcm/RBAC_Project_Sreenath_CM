import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InnerHeaderComponent } from './feature/layout/inner-header/inner-header.component';
import { InnerLayoutComponent } from './feature/layout/inner-layout/inner-layout.component';
import { LoginLayoutComponent } from './feature/layout/login-layout/login-layout.component';
import {MatTableModule} from '@angular/material/table';
import { DialogModule } from 'primeng/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
@NgModule({
  declarations: [
    AppComponent,
    // InnerHeaderComponent,
    InnerLayoutComponent,
    LoginLayoutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatTableModule,
    DialogModule,
    BrowserAnimationsModule
  ],
  exports: [
    // InnerHeaderComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
