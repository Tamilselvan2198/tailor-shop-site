import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  testimonials = [
    {
      name: 'Rajesh Kumar',
      text: 'Excellent stitching quality! The suit fits perfectly.',
      rating: 5,
    },
    { name: 'Priya Sharma', text: 'Beautiful bridal lehenga. Got so many compliments!', rating: 5 },
    {
      name: 'Amit Patel',
      text: 'Professional service and timely delivery. Highly recommend.',
      rating: 5,
    },
  ];

  stats = [
    { number: '25+', label: 'Years Experience' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '500+', label: 'Designs Created' },
    { number: '100%', label: 'Satisfaction' },
  ];

  constructor() {}

  ngOnInit(): void {}
}
