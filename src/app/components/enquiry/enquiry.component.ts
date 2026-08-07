import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnquiryService } from '../../services/enquiry.service';

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.scss'],
})
export class EnquiryComponent {
  enquiry = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  };

  submitted = false;
  loading = false;
  errorMessage = '';

  services = [
    'Classic Suit Stitching',
    'Designer Shirts',
    'Custom Trousers',
    'Traditional Kurta',
    'Western Dresses',
    'Bridal Lehenga',
    'Other',
  ];

  constructor(private enquiryService: EnquiryService) {}

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';

    this.enquiryService.submitEnquiry(this.enquiry).subscribe({
      next: () => {
        this.submitted = true;
        this.loading = false;
        this.resetForm();
      },
      error: (err) => {
        this.errorMessage = 'Failed to submit enquiry. Please try again.';
        this.loading = false;
      },
    });
  }

  resetForm() {
    this.enquiry = {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    };
  }

  newEnquiry() {
    this.submitted = false;
  }
}
