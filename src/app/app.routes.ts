import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { StitchingDetailsComponent } from './components/stitching-details/stitching-details.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { ContactComponent } from './components/contact/contact.component';
import { EnquiryComponent } from './components/enquiry/enquiry.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'stitching', component: StitchingDetailsComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'enquiry', component: EnquiryComponent },
  { path: '**', redirectTo: '' },
];
