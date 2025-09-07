import { AfterViewInit, ChangeDetectorRef, Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { LoadingService } from './services/loading.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements AfterViewInit {
  loading: boolean = false;
  type: string = "";
  title = 'Template UI';
  loadingSubscription: Subscription = new Subscription();

  constructor(
    private loaderService: LoadingService,
    private cdr?: ChangeDetectorRef
  ) { }

  ngAfterViewInit() {
    this.loadingSubscription.add(
      this.loaderService.httpProgress().subscribe((status: boolean) => {
        this.loading = status;
      })
    );
  }

  ngAfterViewChecked() {
    this.cdr!.detectChanges();
  }

  ngOnDestroy() {
    this.loadingSubscription.unsubscribe();
  }
}
