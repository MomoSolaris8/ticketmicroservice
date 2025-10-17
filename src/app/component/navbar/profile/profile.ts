import { Component, DestroyRef, inject, signal, ViewContainerRef } from '@angular/core';
import { AppStore } from '../../../store/app.store';
import { CommonModule, Location } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HotToastService } from '@ngxpert/hot-toast';
import { Settings } from '../../../enum/settings.enum';
import { ModalService } from '../../../service/modal.service';
import { EMPTY, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { getFileFormData } from '../../../utils/fileutils';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html'
})
export class ProfileComponent {
  Settings = Settings;
  readonly mode = signal<'view' | 'edit'>('view');
  readonly store = inject(AppStore);
  private destroyRef = inject(DestroyRef);
  private readonly location = inject(Location);
  private toastService = inject(HotToastService);
  private viewRef = inject(ViewContainerRef);
  private modalService = inject(ModalService);

  ngOnInit(): void {
    if (!this.store.profile) {
      this.store.getProfile();
    }
  }

  goBack = () => this.location.back();

  switchMode = () => this.mode() == 'view' ? this.mode.update(_mode => 'edit') : this.mode.update(_mode => 'view');

  updatePhoto = (file: File) => this.store.updatePhoto(getFileFormData(file))

  toggleMfa = (mode: 'enable' | 'disable') => mode === 'enable' ? this.store.enableMfa() : this.store.disableMfa();

  updateRole = (role: string) => this.store.updateRole(role);

  updateUser = (form: NgForm) => {
    this.store.updateUser(form.value);
    this.mode.update(_mode => 'view');
  };

  updatePassword = (form: NgForm) => {
    this.store.updatePassword(form.value);
    form.reset();
  };

  toggleSettings = (settings: Settings) => {
    if (this.store.profile().role === 'ADMIN' || this.store.profile().role === 'SUPER_ADMIN') {
      switch (settings) {
        case Settings.EXPIRED:
          this.toggleAccountExpired();
          break;
        case Settings.LOCKED:
          this.toggleAccountLocked();
          break;
        case Settings.ENABLED:
          this.toggleAccountEnabled();
          break;
      }
    } else {
      this.toastService.error('You don\'t have permission to change account settings');
    }
  };

  private toggleAccountExpired = () => {
      this.modalService
        .open(this.viewRef, { message: 'Are you sure you wanna change Account Expired?', type: 'warning', subtitle: 'Updating account settings may change user access.' })
        .pipe(
          switchMap(() => {
            this.store.toggleAccountExpired();
            return EMPTY;
          }), takeUntilDestroyed(this.destroyRef)).subscribe();
    };

    private toggleAccountLocked = () => {
      this.modalService
        .open(this.viewRef, { message: 'Are you sure you wanna change Account Locked?', type: 'warning', subtitle: 'Updating account settings may change user access.' })
        .pipe(
          switchMap(() => {
            this.store.toggleAccountLocked();
            return EMPTY;
          }), takeUntilDestroyed(this.destroyRef)).subscribe();
    };

    private toggleAccountEnabled = () => {
      this.modalService
        .open(this.viewRef, { message: 'Are you sure you wanna change Account Enabled?', type: 'warning', subtitle: 'Updating account settings may change user access.' })
        .pipe(
          switchMap(() => {
            this.store.toggleAccountEnabled();
            return EMPTY;
          }), takeUntilDestroyed(this.destroyRef)).subscribe();
    };

}