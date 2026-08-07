import { Injectable } from '@angular/core';
import { GalleryImage } from '../models/gallery.model';
import { StitchingService } from '../models/stitching.model';

@Injectable({
  providedIn: 'root',
})
export class GalleryService {
  private galleryImages: GalleryImage[] = [
    {
      id: 1,
      title: 'Classic Suit',
      url: 'assets/gallery1.png',
      category: 'Formal',
      description: 'Perfect for weddings and formal events',
    },
    {
      id: 2,
      title: 'Casual Shirt',
      url: 'assets/gallery2.png',
      category: 'Casual',
      description: 'Comfortable everyday wear',
    },
    {
      id: 3,
      title: 'Traditional Kurta',
      url: 'assets/gallery3.png',
      category: 'Traditional',
      description: 'Festive and cultural attire',
    },
    {
      id: 4,
      title: 'Western Blazer',
      url: 'assets/gallery4.png',
      category: 'Western',
      description: 'Modern and stylish',
    },
    {
      id: 5,
      title: 'Bridal Lehenga',
      url: 'assets/gallery5.png',
      category: 'Bridal',
      description: 'Exquisite bridal collection',
    },
    {
      id: 6,
      title: 'Designer Saree',
      url: 'assets/gallery6.png',
      category: 'Traditional',
      description: 'Elegant designer sarees',
    },
  ];

  getGalleryImages(): GalleryImage[] {
    return this.galleryImages;
  }

  getImageById(id: number): GalleryImage | undefined {
    return this.galleryImages.find((img) => img.id === id);
  }

  getImagesByCategory(category: string): GalleryImage[] {
    return this.galleryImages.filter((img) => img.category === category);
  }
}
