import { CommonModule, Location } from '@angular/common';
import { Component, inject, TemplateRef } from '@angular/core';
import { AppStore } from '../../../../store/app.store';
import { DialogService } from '@ngneat/dialog';
import { FormsModule, NgForm } from '@angular/forms';
import { getFormData } from '../../../../utils/fileutils';
import { RouterLink } from '@angular/router';
import { MessageGroup } from '../../../../pipe/message.pipe';

@Component({
  selector: 'app-messages',
  imports: [CommonModule, FormsModule, RouterLink, MessageGroup],
  templateUrl: './messages.html'
})
export class MessagesComponent {
  private readonly location = inject(Location);
  readonly store = inject(AppStore);
  private dialogService = inject(DialogService);

  ngOnInit(): void {
    this.store?.getMessages();
  }

  saveMessage = (form: NgForm) => {
    this.store.sendMessage(getFormData(form.value, null));
    this.closeModal();
  };
  
  openModal = (templage: TemplateRef<HTMLDivElement>) => this.dialogService.open(templage, { id: new Date().getTime().toString() });
  
  closeModal = () => this.dialogService.closeAll();

}