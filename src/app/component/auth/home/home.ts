import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StorageService } from '../../../service/storage.service';
import { UserService } from '../../../service/user.service';
import { HotToastService } from '@ngxpert/hot-toast';
import { CommonModule } from '@angular/common';
import { EMPTY, Observer, switchMap } from 'rxjs';
import { IAuthentication } from '../../../interface/IAuthentication';
import { Key } from '../../../enum/cache.key';
import { getFormData } from '../../../utils/fileutils';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrls: ['./home.css']

})
export class HomeComponent {
  // https://www.npmjs.com/package/angular-oauth2-oidc/v/8.0.2
  loading = signal<boolean>(true);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private storage = inject(StorageService);
  private userService = inject(UserService);
  private toastService = inject(HotToastService);
  private activatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    if (this.userService.isAuthenticated() && !this.userService.isTokenExpired()) {
      this.storage.getRedirectUrl() ? this.router.navigate([this.storage.getRedirectUrl()]) : this.router.navigate(['/dashboard']);
      return;
    } else {
      this.activatedRoute.queryParamMap.pipe(
        switchMap((params: ParamMap) => {
          const code = params.get('code');
          if (code) {
            this.loading.set(true);
            return this.userService.validateCode$(this.formData(code));
          } else {
            this.loading.set(false);
            return EMPTY;
          }
        }),
        //delay(5 * 1000),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe(this.verifyCode);
    }
  }

  private verifyCode: Observer<any> = {
    next: (response: IAuthentication) => {
      this.saveToken(response);
      this.storage.getRedirectUrl() ? this.router.navigate([this.storage.getRedirectUrl()]) : this.router.navigate(['/dashboard']);
    },
    error: (error: string) => {
      this.loading.set(false);
      this.toastService.error(error);
    },
    complete: () => {}
  };

  private formData = (code: string) => getFormData({ code, client_id: 'client', grant_type: 'authorization_code', redirect_uri: 'http://localhost:3000', code_verifier: 'GO8lnYFhjjj748E_SvXcaKECNsWAJKsaoG389nIYhN7pexZVjp4hQ7YW3OSKqMvbW-MhgibVSkc7XU8Ure1461muG5W8bvLh-d-en3dibf4yih8CfQBzD5xqUCBY3GJE' }, null);

  private saveToken = (response: IAuthentication) => {
    this.storage.set(Key.TOKEN, response.access_token);
    this.storage.set(Key.REFRESH_TOKEN, response.refresh_token);
  };

}
