import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Enquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  date: Date;
  status: 'pending' | 'contacted' | 'completed';
}

@Injectable({
  providedIn: 'root',
})
export class EnquiryService {
  private enquiries: Enquiry[] = [];
  private enquirySubject = new BehaviorSubject<Enquiry[]>(this.enquiries);

  constructor() {
    // Load from localStorage if available
    const saved = localStorage.getItem('enquiries');
    if (saved) {
      this.enquiries = JSON.parse(saved);
      this.enquirySubject.next(this.enquiries);
    }
  }

  submitEnquiry(enquiryData: Omit<Enquiry, 'id' | 'date' | 'status'>): Observable<Enquiry> {
    return new Observable((observer) => {
      const newEnquiry: Enquiry = {
        ...enquiryData,
        id: Date.now(),
        date: new Date(),
        status: 'pending',
      };
      this.enquiries.push(newEnquiry);
      this.saveToLocalStorage();
      this.enquirySubject.next(this.enquiries);
      observer.next(newEnquiry);
      observer.complete();
    });
  }

  getEnquiries(): Observable<Enquiry[]> {
    return this.enquirySubject.asObservable();
  }

  private saveToLocalStorage() {
    localStorage.setItem('enquiries', JSON.stringify(this.enquiries));
  }
}
