import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  contactInfo = {
    address: '13, Mariamman Kovil North, Thiruvettakudi, Karaikal - 609609',
    phone: '+91 78457 37738',
    email: 'nishatailors@gmail.com',
    timings: 'Mon-Sat: 09:00 AM - 09:00 PM, Sun: Closed',
  };

  mapUrl =
    'https://maps.app.goo.gl/6UQZJpvNDTvaKh118';
}
