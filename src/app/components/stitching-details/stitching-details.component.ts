import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StitchingService } from '../../models/stitching.model';

@Component({
  selector: 'app-stitching-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stitching-details.component.html',
  styleUrls: ['./stitching-details.component.scss'],
})
export class StitchingDetailsComponent implements OnInit {
  selectedCategory: string = 'all';
  selectedService: any = null;

  services: StitchingService[] = [
    {
      id: 1,
      name: 'Classic Suit Stitching',
      description:
        'Expertly tailored suits with perfect fitting, premium fabrics, and elegant finishing.',
      price: '₹2,500 - ₹5,000',
      duration: '3-4 days',
      image: 'assets/suit.png',
      category: 'mens',
      features: [
        'Hand-stitched lapels',
        'Custom lining',
        'Multiple fitting sessions',
        'Button selection',
      ],
    },
    {
      id: 2,
      name: 'Designer Shirts',
      description:
        'Crisp, comfortable shirts with customizable collars and cuffs for the perfect fit.',
      price: '₹800 - ₹1,500',
      duration: '2-3 days',
      image: 'assets/shirt.png',
      category: 'mens',
      features: [
        'Choice of collar styles',
        'French cuffs available',
        'Premium cotton',
        'Custom embroidery',
      ],
    },
    {
      id: 3,
      name: 'Custom Trousers',
      description: 'Perfectly fitted trousers for any occasion, from formal to casual wear.',
      price: '₹1,000 - ₹2,000',
      duration: '2-3 days',
      image: 'assets/trousers.png',
      category: 'mens',
      features: [
        'Multiple fits available',
        'Choice of fabrics',
        'Custom waistband',
        'Hidden pockets',
      ],
    },
    {
      id: 4,
      name: 'Traditional Kurta',
      description:
        'Beautifully crafted kurtas with intricate detailing for festive and special occasions.',
      price: '₹1,500 - ₹3,000',
      duration: '3-5 days',
      image: 'assets/kurta.png',
      category: 'mens',
      features: ['Hand-embroidered', 'Premium fabrics', 'Custom necklines', 'Traditional patterns'],
    },
    {
      id: 5,
      name: 'Western Dresses',
      description: 'Fashion-forward western wear tailored to your style and preferences.',
      price: '₹1,800 - ₹4,000',
      duration: '3-4 days',
      image: 'assets/western.png',
      category: 'womens',
      features: ['Modern designs', 'Quality fabrics', 'Perfect fit', 'Customization options'],
    },
    {
      id: 6,
      name: 'Bridal Lehenga',
      description: 'Exquisite bridal wear with intricate embroidery and traditional craftsmanship.',
      price: '₹10,000 - ₹25,000',
      duration: '7-10 days',
      image: 'assets/bridal.png',
      category: 'womens',
      features: ['Hand-embroidered', 'Premium silk', 'Custom design', 'Multiple fittings'],
    },
  ];

  get filteredServices() {
    if (this.selectedCategory === 'all') {
      return this.services;
    }
    return this.services.filter((s) => s.category === this.selectedCategory);
  }

  selectService(service: StitchingService) {
    this.selectedService = service;
  }

  closeDetails() {
    this.selectedService = null;
  }

  ngOnInit(): void {}
}
