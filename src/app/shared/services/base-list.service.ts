import { Directive, Input, OnInit } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Output, EventEmitter, Injector, Inject } from '@angular/core';
import { DynamicDialogRef, DialogService } from 'primeng/dynamicdialog';
import { ItemPage } from 'src/app/components/shared/services/model/itemPage';
import { ItemFilter } from '../../components/shared/services/model/itemFilter';
import { ConfirmationService, ConfirmEventType, MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';

@Directive()
export class BaseListService implements OnInit {

    titleSave: string = ''
    titleEdit: string = ''
    componentSave: any;
    componentUpdate: any;
    componentDelete: any;

    dialogService: any;
    confirmationService: any;
    messageService: any;
    confirmEventType: any;
    resource: any;

    ref: DynamicDialogRef | any;
    router: Router;
    route: ActivatedRoute;

    protected _service: any;
    protected _item: BehaviorSubject<any | null> = new BehaviorSubject(null);
    protected _items: any;
    protected _isSidebarVisible: BehaviorSubject<any | null> = new BehaviorSubject(null);
    protected isDataResolved: BehaviorSubject<any | null> = new BehaviorSubject(false);
    protected _selects: BehaviorSubject<any | null> = new BehaviorSubject(null);
    private isLoading: BehaviorSubject<any | null> = new BehaviorSubject(false);
    private _pagination: BehaviorSubject<any | null> = new BehaviorSubject<ItemPage>({
        pageSize: 12,
        pageNumber: 1
    });

    @Output() items = new EventEmitter<any>();
    @Input() wheres: any = {};
    @Input() selects: any = {};

    constructor(@Inject(Injector) private injector: Injector) {
        this.dialogService = injector.get(DialogService)
        this.confirmationService = injector.get(ConfirmationService)
        this.messageService = injector.get(MessageService)
        this.router = injector.get(Router);
        this.route = injector.get(ActivatedRoute);
    }

    ngOnInit(): void {
        this.getData();
    }

    get entity$(): Observable<any> {
        return this._item.asObservable();
    }

    get isSidebarVisible$(): Observable<any> {
        return this._isSidebarVisible.asObservable();
    }

    get items$(): Observable<any> {
        return this._items.asObservable();
    }

    get pagination$(): Observable<any> {
        return this._pagination.asObservable();
    }

    get isLoading$(): Observable<any> {
        return this.isLoading.asObservable();
    }

    get isDataResolved$(): Observable<any> {
        return this.isDataResolved.asObservable();
    }

    onSearch(wheres = {}): void {
        if (this.wheres?.param && this.wheres?.param.trim()) {
            this.getData();
        }
    }

    paginate($event: any): void {
        const pagination = this._pagination.getValue();
        pagination.pageNumber = $event.page;
        this._pagination.next({ ...pagination, pageNumber: $event.page });
        this.getData();
    }

    prepareProperties() {
        this.isLoading.next(true)
        this.isDataResolved.next(false);
        this._items.next([]);
    }

    processResponse(response: any) {
        if (response?.pageable) {
            const responsePagination = response?.pageable;
            this._pagination.next({
                pageNumber: responsePagination?.pageNumber,
                pageSize: responsePagination?.pageSize,
                totalPages: response?.totalPages,
                totalElements: response?.totalElements,
                last: response?.last,
                first: response?.first,
                empty: response?.empty,
            });
        }

        if (response?.content && response?.content.length > 0) {
            this.isDataResolved.next(true);
            this._items.next(response?.content);
            console.table(response?.content);
        }

        this.isLoading.next(false)
    }

    getData(_arguments: any = {}): Observable<any> {
        this.prepareProperties()
        let { pageNumber: _page, pageSize: _limit } = this._pagination.getValue();
        let params: ItemFilter = {
            itemPage: {
                pageNumber: _page,
                pageSize: _limit,
            }
        }
        const paramsUrl: any = {
            ...this.wheres,
            _page,
            _limit,
        };

        this.setQueryParams(paramsUrl);
        return this._service.getData(params)
            .subscribe({
                next: (response: any) => {
                    this.processResponse(response)
                },
                error: (error: any) => {
                    this.isLoading.next(false)
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: "Ha ocurrido un error en la solicitud de los datos" });
                }
            })
    }

    onCreate() {
        this.onShowModal(this.componentSave, {}, this.titleSave)
    }

    onEdit(item: any) {
        this.onShowModal(this.componentUpdate, item, this.titleEdit)
    }

    onShowModal(component: any, item: any, title: string) {
        this.ref = this.dialogService.open(component, {
            header: title,
            width: '35%',
            contentStyle: { 'overflow': 'auto' },
            data: {
                entity: item
            }
        });
    }

    onDelete(id: any) {
        const options = {
            header: ' ',
            message: '¿Desea confirmar esta acción?',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: "Si, eliminar",
            rejectLabel: "Cancelar",
            acceptIcon: '&',
            rejectIcon: '&',
            accept: () => {
                this.messageService.add({ severity: 'success', summary: 'Success', detail: `Elemento eliminado con éxito ${id}` });
            }
        };
        this.confirmationService.confirm(options);
    }

    setQueryParams(params: Record<string, any>) {
        const urlTree = this.router.createUrlTree([], {
            relativeTo: this.route,
            queryParams: {
                ...params,
            },
            queryParamsHandling: 'merge',
            preserveFragment: true,
        });
        this.router.navigateByUrl(urlTree);
    }
}
    