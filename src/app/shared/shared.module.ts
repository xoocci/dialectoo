import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { TranslateModule,  } from '@ngx-translate/core';
import { ToastModule } from 'primeng/toast';
import { ChartModule } from 'primeng/chart';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { MatIconModule } from '@angular/material/icon';
import { ButtonModule } from 'primeng/button';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import {PaginatorModule} from 'primeng/paginator';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog'; 

@NgModule({
  declarations: [],
  imports: [ 
  ],
  exports: [
    HttpClientModule,
    TranslateModule,
    CommonModule,
    ButtonModule,
    MatIconModule,
    ChartModule,
    ToastModule,
    MenubarModule,
    MenuModule,
    TableModule,
    FormsModule,
    InputTextModule,
    PaginatorModule,
    ProgressSpinnerModule,
    ConfirmDialogModule,
    ReactiveFormsModule,   
  ],
  providers:[
    DialogService,
    MessageService,
    ConfirmationService,
    DynamicDialogRef,
    DynamicDialogConfig,
    UntypedFormBuilder, 

  ]
})
export class SharedModule { }
