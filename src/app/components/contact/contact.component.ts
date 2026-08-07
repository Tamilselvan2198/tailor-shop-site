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
    address: '123, Fashion Street, Near City Mall, Mumbai - 400001',
    phone: '+91 98765 43210',
    email: 'nishatailors@gmail.com',
    timings: 'Mon-Sat: 10:00 AM - 8:00 PM, Sun: Closed',
  };

  mapUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.5555!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7c1b1c1c1c1%3A0x9b1c1c1c1c1c1c1!2sMumbai!5e0!3m2!1sen!2sin!4v1234567890';
}
