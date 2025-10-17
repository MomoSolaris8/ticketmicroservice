import { Component, DestroyRef, inject } from '@angular/core';
import { AppStore } from '../../../../store/app.store';
import { defaultQuery, IQuery } from '../../../../interface/query';
import { debounceTime, distinct, Subject } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ExtractArrayValue } from '../../../../pipe/extractvalue.pipe';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tickets',
  imports: [CommonModule, ExtractArrayValue, RouterLink],
  templateUrl: './tickets.html'
})
export class TicketsComponent {
  protected store = inject(AppStore);
  private destroyRef = inject(DestroyRef);
  private readonly inputSubject: Subject<IQuery> = new Subject();

  ngOnInit(): void {
    if(!this.store?.tickets()) {
      this.store?.getTickets(defaultQuery);
    }
    this.inputSubject.pipe(debounceTime(500), distinct(), takeUntilDestroyed(this.destroyRef))
    .subscribe((query) => {
      this.store?.getTickets(query);
      this.store?.setCurrentPage(query.page);
    })
  }

  searchTickets = (query: IQuery) => this.inputSubject.next(query);

  filterTickets = (query: IQuery) => {
    this.store?.setCurrentPage(query.page);
    this.store?.getTickets(query);
  };

}