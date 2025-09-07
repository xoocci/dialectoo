import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { ButtonModule } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { PasswordModule } from 'primeng/password';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { TreeModule } from 'primeng/tree';
import { environment } from '../environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ApiModule, Configuration, ConfigurationParameters } from './components/shared/services';
import { initApp } from './util/translate.util';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TableModule } from 'primeng/table';
import { MessageService } from 'primeng/api';
import { empleadoComponent } from './empleado/empleado.component';
import { empleadoService } from './empleado.service';
import { articuloService } from './articulo.service';
import { articuloComponent } from './articulo/articulo.component';
import { almacenComponent } from './almacen/almacen.component';
import { almacenService } from './almacen.service';
import { ReportModule } from './components/report/report.module';


export function apiConfigFactory(): Configuration {
  const params: ConfigurationParameters = {
    // set configuration parameters here.
    basePath: environment.API_URL,
  };

  return new Configuration(params);
}
@NgModule({
  declarations: [
    AppComponent,
    empleadoComponent,
    articuloComponent,
    almacenComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    TranslateModule.forRoot(),
    FormsModule,
    HttpClientModule,
    ApiModule.forRoot(apiConfigFactory),
    ButtonModule,
    ReactiveFormsModule,
    AccordionModule,
    BrowserAnimationsModule,
    CheckboxModule,
    MessagesModule,
    MessageModule,
    NgbModule,
    TreeModule,
    FontAwesomeModule,
    MatInputModule,
    MatIconModule,
    ChartModule,
    ToastModule,
    ProgressSpinnerModule,
    PasswordModule,
    InputTextModule,
    MenubarModule,
    MenuModule,
    ConfirmDialogModule,
    TableModule,
    ReportModule,
  ],
  providers: [ 
    MessageService,
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    {
      provide: APP_INITIALIZER,
      useFactory: initApp,
      deps: [HttpClient, TranslateService],
      multi: true
    },
    empleadoService,
    articuloService,
    almacenService
  ],
  bootstrap: [AppComponent]
})

export class AppModule { }
