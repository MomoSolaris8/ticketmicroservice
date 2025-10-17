import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, signal, TemplateRef, WritableSignal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DialogService } from '@ngneat/dialog';
import { AppStore } from '../../store/app.store';
import { formatFileSize, getFormData, logoutUrl } from '../../utils/fileutils';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../../service/user.service';
import { StorageService } from '../../service/storage.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  host: { '(document:click)': 'onClick($event)' }
})
export class NavbarComponent {
  isNavOpen = signal(false);
  isMenuOpen = signal(false);
  filesToSave: File[] = [];
  files = signal<{ name: string, size: string }[]>([]);
  private dialogService = inject(DialogService);
  private userService = inject(UserService);
  private storage = inject(StorageService);
  protected store = inject(AppStore);

  ngOnInit() {
    this.store?.getProfile();
    this.store?.getMessages();
  }

  onFileChange = (files: FileList) => {
    const fileArray: { name: string, size: string }[] = [];
    Array.from(files).forEach(file => {
      fileArray.push({ name: file.name, size: formatFileSize(file.size) });
      this.filesToSave.push(file);
    });
    this.files.set(fileArray);
  };

  removeFile = (file: File) => {
    this.files.set([...this.files().filter(currentFile => currentFile.name !== file.name)]);
    this.filesToSave = [...this.filesToSave.filter(currentFile => currentFile.name !== file.name)];
  };

  saveTicket = (ticketForm: NgForm) => {
    const form = getFormData(ticketForm.value, this.filesToSave);
    this.store.saveTicket(form);
    //ticketForm.reset();
    this.files.set([]);
    this.filesToSave = [];
    this.closeModal();
  };

  //@HostListener('document:click', ['$event'])
  onClick = (event: MouseEvent) => {
    const target = <HTMLElement>event.target;
    const usermenu = target.closest('.usermenu');
    if(!usermenu) {
      this.isMenuOpen.set(false);
    }
    const navmenu = target.closest('.navmenu');
    if(!navmenu) {
      this.isNavOpen.set(false);
    }
  };

  openModal = (templage: TemplateRef<HTMLDivElement>) => this.dialogService.open(templage, { id: new Date().getTime().toString() });

  closeModal = () => this.dialogService.closeAll();

  toggleMenu = () => this.isMenuOpen.update(isOpen => !isOpen);

  toggleNav = () => this.isNavOpen.update(isOpen => !isOpen);

  logOut = () => {
    this.userService.logOut();
    this.storage.removeRedirectUrl();
    //this.router.navigate(['/home']) if you don't wanna allow the users to terminate their session
    window.location.href = logoutUrl;
  };
}