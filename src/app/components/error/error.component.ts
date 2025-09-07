import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Error } from '../shared/error';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.scss']
})
export class ErrorComponent implements OnInit {

  constructor(private location: Location) { }

  errorType: string = "";
  ngOnInit(): void {
    history.state.error == undefined ? this.errorType = Error.NOT_FOUND : this.errorType = history.state.error as Error;
  }

  goBack() {
    this.location.back()
  }
}
