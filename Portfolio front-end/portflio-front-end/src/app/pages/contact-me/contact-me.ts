import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { ContactData } from '../../services/contact';
import { ContactService } from '../../services/contact';

@Component({
  selector: 'app-contact-me',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './contact-me.html',
  styleUrls: ['./contact-me.css']
})
export class ContactMe {
  contact?: ContactData;
  editMode = false;
  updatedData: Partial<ContactData> = {};

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContact();
  }

  loadContact() {
    this.contactService.getContact().subscribe({
      next: (data) => {
        this.contact = data;
        this.updatedData = { ...this.contact };
      },
      error: (err) => console.error(err)
    });
  }

  saveChanges() {
    if (!this.contact) return;
    this.contactService.updateContact(this.contact._id, this.updatedData).subscribe({
      next: (updated) => {
        this.contact = updated;
        this.editMode = false;
      },
      error: (err) => console.error(err)
    });
  }
}
