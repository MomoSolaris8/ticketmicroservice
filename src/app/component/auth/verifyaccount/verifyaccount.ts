import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../../service/user.service';
import { HotToastService } from '@ngxpert/hot-toast';
import { CommonModule } from '@angular/common';
import { delay, EMPTY, Observer, switchMap } from 'rxjs';
import { IResponse } from '../../../interface/response';

@Component({
  selector: 'app-verifyaccount',
  imports: [],
  templateUrl: './verifyaccount.html'
})
export class Verifyaccount {
  state = signal<{ loading: boolean, message: string, error: string | any }>({ loading: false, message: undefined, error: undefined })
  private destroyRef = inject(DestroyRef);
  private userService = inject(UserService);
  private toastService = inject(HotToastService);
  private activatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.pipe(
      switchMap((params: ParamMap) => {
        const token = params.get('token');
        if(token) {
          this.state.set({ loading: true, message: undefined, error: undefined });
          return this.userService.verifyAccountToken$(token);
        } else {
          this.state.set({ loading: false, message: undefined, error: 'Invalid link. Please try again.' });
          return EMPTY;
        }
      }),
      //delay(5 * 1000),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(this.verifyAccount);
  }

  closeMessage = () => this.state.set({ loading: false, message: undefined, error: undefined });

  private verifyAccount: Observer<any> = {
    next: (response: IResponse) => {
      this.state.set({ loading: false, message: response.message, error: undefined });
      this.toastService.success('Account has been verified');
    },
    error: (error: string) => {
      this.state.set({ loading: false, message: undefined, error });
      this.toastService.error(error);
    },
    complete: () => {}
  };

}