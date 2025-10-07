import { Component, DestroyRef, inject, signal, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StorageService } from '../../../service/storage.service';
import { UserService } from '../../../service/user.service';
import { HotToastService } from '@ngxpert/hot-toast';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './register.html',
})
export class Register implements OnInit {
  state = signal<{ loading: boolean, message: string | undefined, error: string | undefined }>({ loading: false, message: undefined, error: undefined })
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly storage = inject(StorageService);
  private readonly userService = inject(UserService);
  private readonly toastService = inject(HotToastService);


ngOnInit(): void {
    if(this.userService.isAuthenticated() && !this.userService.isTokenExpired()) {
      this.storage.getRedirectUrl() ? this.router.navigate([this.storage.getRedirectUrl()]) : this.router.navigate(['/dashboard']);
    }
  }

  closeMessage = () => this.state.set({ loading: false, message: undefined, error: undefined });

  register = (form: NgForm) => {
    this.state.set({ loading: true, message: undefined, error: undefined });
    this.userService.register$(form.value).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: response => {
        this.state.set({ loading: false, message: response.message, error: undefined });
        this.toastService.success(response.message);
      },
      error: (error: string) => {
        this.state.set({ loading: false, message: undefined, error });
        this.toastService.error(error);
      },
      complete: () => form.reset()
    });
  };

}

