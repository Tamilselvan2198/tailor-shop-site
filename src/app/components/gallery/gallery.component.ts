import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../services/gallery.service';
import { GalleryImage } from '../../models/gallery.model';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
})
export class GalleryComponent implements OnInit {
  images: GalleryImage[] = [];
  selectedImage: GalleryImage | null = null;
  categories: string[] = ['All'];
  selectedCategory: string = 'All';
  filteredImages: GalleryImage[] = [];

  constructor(private galleryService: GalleryService) {}

  ngOnInit() {
    this.images = this.galleryService.getGalleryImages();
    this.filteredImages = this.images;
    this.categories = ['All', ...new Set(this.images.map((img) => img.category))];
  }

  filterImages(category: string) {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredImages = this.images;
    } else {
      this.filteredImages = this.images.filter((img) => img.category === category);
    }
  }

  openImage(image: GalleryImage) {
    this.selectedImage = image;
    document.body.style.overflow = 'hidden';
  }

  closeImage() {
    this.selectedImage = null;
    document.body.style.overflow = '';
  }
}
