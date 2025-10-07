import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StorageService } from '../../../service/storage.service';
import { UserService } from '../../../service/user.service';
import { HotToastService } from '@ngxpert/hot-toast';
import { CommonModule } from '@angular/common';
import { getFormData } from '../../../utils/fileutils';

@Component({
  selector: 'app-resetpassword',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './resetpassword.html'
})
export class Resetpassword {
  state = signal<{ loading: boolean, message: string, error: string | any }>({ loading: false, message: undefined, error: undefined })
    private router = inject(Router);
    private destroyRef = inject(DestroyRef);
    private storage = inject(StorageService);
    private userService = inject(UserService);
    private toastService = inject(HotToastService);
  
    ngOnInit(): void {
      if(this.userService.isAuthenticated() && !this.userService.isTokenExpired()) {
        this.storage.getRedirectUrl() ? this.router.navigate([this.storage.getRedirectUrl()]) : this.router.navigate(['/dashboard']);
        return;
      }
    }
  
    closeMessage = () => this.state.set({ loading: false, message: undefined, error: undefined });
  
    resetPassword = (form: NgForm) => {
      this.state.set({ loading: true, message: undefined, error: undefined });
      this.userService.resetPassword$(getFormData(form.value, null)).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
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
