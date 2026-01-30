// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { ContactsService, Contact } from '../../services/contacts.service';

// @Component({
//   selector: 'app-contact',
//   standalone: true,
//   imports: [FormsModule],
//   templateUrl: './contact.html',
//   styleUrls: ['./contact.css'],
// })
// export class ContactComponent {
//   contact: Contact = {
//     fullName: '',
//     emailAddress: '',
//     mobileNo: '',
//     description: ''
//   };

//   constructor(private contactsService: ContactsService) {}

//   submitForm() {
//     console.log('Sending contact:', this.contact);

//     this.contactsService.createContact(this.contact).subscribe({
//       next: (res) => {
//         console.log('API response:', res);
//         alert('Message sent successfully!');
//         // Reset form
//         this.contact = { fullName: '', emailAddress: '', mobileNo: '', description: '' };
//       },
//       error: (err) => {
//         console.error('API request failed:', err);
//         alert(`Failed to send message. Status: ${err.status}`);
//       }
//     });
//   }
// }
