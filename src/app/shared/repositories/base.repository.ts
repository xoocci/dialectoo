import { Observable } from "rxjs";

export interface IBaseRepository {
    getData(params: any): Observable<any>;
}