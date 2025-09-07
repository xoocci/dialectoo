import { Injectable, OnInit } from "@angular/core";
import {AsyncValidatorFn, ValidationErrors,AbstractControl} from '@angular/forms';
import { Observable, of} from 'rxjs';
import { AuthenticationControllerService } from '../shared/services';
import { map,catchError } from 'rxjs/operators';
  @Injectable({
    providedIn: "root"
  })
  export class EmailValidators{
    
    domains: string[] = [];

    constructor(private authenticationService: AuthenticationControllerService){
      this.authenticationService.validDomains().subscribe(data=>{
        this.domains = data;
      });
    }
   
    checkDomain(email:string):Observable<boolean>{
      return of(this.domains.includes(email.split("@")[1]));
    }

    domainValidator(): AsyncValidatorFn{
      return (control:AbstractControl): Observable<ValidationErrors | null> =>{
        return this.checkDomain(control.value).pipe(
            map(exists=>(!exists? {domainExists:true} : null)),
            catchError(async (err) => null)
          );
      }
    }

    checkAccount(email:string):Observable<boolean>{
      if(this.domains.includes(email.split("@")[1])){
        return this.authenticationService.accountExists(email).pipe(map(res=>res));
      }
      return of (false);
    }

    accountExistsValidator(): AsyncValidatorFn{
      return(control:AbstractControl):Observable<ValidationErrors | null> =>{
        return this.checkAccount(control.value).pipe(
          map(exists=>(exists?{accountExists:true}:null)),
          catchError(async (err)=>null)
        );
      }
    }

  }