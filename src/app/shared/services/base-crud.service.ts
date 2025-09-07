import { ChangeDetectorRef, Directive, EventEmitter, Inject, Injector, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { UntypedFormBuilder, FormGroup } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { BehaviorSubject, Observable, of, Subject } from 'rxjs';

@Directive()
export class BaseCrudService implements OnInit {
    edit: boolean = false;
    @Output() save: any = new EventEmitter<any>();
    @Output() update: any = new EventEmitter<any>();
    @Input() entity: any = {};
    @Input() formTitle: string = ""
    @Input() labelButtonAccept: string = "Aceptar"
    @Input() labelButtonReject: string = "Cancelar"

    protected isLoading: BehaviorSubject<any> = new BehaviorSubject(false);
    protected _service: any;
    protected _cdr: ChangeDetectorRef;
    protected _formBuilder: UntypedFormBuilder;
    public formGroup: FormGroup | any;
    public dialogRef: DynamicDialogRef;
    public dialogConfig: DynamicDialogConfig;
    dialogService: any;
    confirmationService: any;
    messageService: any;
    confirmEventType: any;

    constructor(@Inject(Injector) private injector: Injector) {
        this._formBuilder = injector.get(UntypedFormBuilder);
        this._cdr = injector.get(ChangeDetectorRef);
        this.dialogRef = injector.get(DynamicDialogRef);
        this.dialogConfig = injector.get(DynamicDialogConfig);
        this.messageService = injector.get(MessageService)
    }

    ngOnInit(): void { }

    get isLoading$(): Observable<boolean> {
        return this.isLoading.asObservable();
    }

    onUpdate(): void {
        this.formGroup.submitted = true;
        if (!this.formGroup.valid) {
            return;
        }
        this.messageService.add({ severity: 'success', summary: 'Success', detail: "Actualizado con éxito" });
        this.dialogRef.close();
    }

    onSave(): void {
        this.formGroup.submitted = true;
        if (!this.formGroup.valid) {
            return;
        }
        console.log(this.entity)
        // this._service.createModel(this.entity).subscribe((response: any) => {
        //     console.log("success")
        // });
        this.messageService.add({ severity: 'success', summary: 'Success', detail: "Registrado con éxito" });
        this.dialogRef.close();
    }

    onCancel() {
        alert("cvancel")
        this.messageService.add({ severity: 'success', summary: 'Success', detail: "Registrado con éxito" });
        this.dialogRef.close();
    }

}
