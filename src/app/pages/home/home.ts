import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  features = [
    {
      icon: '🌿',
      title: '100% Natural',
      description: 'Pure sugarcane extract with no chemicals or preservatives'
    },
    {
      icon: '⚡',
      title: 'Energy Boost',
      description: 'Natural complex carbs for sustained energy release'
    },
    {
      icon: '💪',
      title: 'Rich in Minerals',
      description: 'Packed with iron, magnesium, and potassium'
    },
    {
      icon: '🍃',
      title: 'Traditional Process',
      description: 'Handcrafted using centuries-old techniques'
    }
  ];

  products = [
    {
      name: 'Organic Block Jaggery',
      description: 'Traditional solid jaggery blocks',
      image: '🧱',
      price: '₹299'
    },
    {
      name: 'Jaggery Powder',
      description: 'Easy-to-use fine powder form',
      image: '✨',
      price: '₹349'
    },
    {
      name: 'Palm Jaggery',
      description: 'Premium palm-derived sweetener',
      image: '🌴',
      price: '₹399'
    }
  ];

  testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Health Enthusiast',
      quote: 'Switching to jaggery was the best decision for my family. It\'s delicious and nutritious!',
      avatar: '👩'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Chef',
      quote: 'The quality of this jaggery is unmatched. It adds perfect sweetness to traditional desserts.',
      avatar: '👨‍🍳'
    },
    {
      name: 'Anita Patel',
      role: 'Nutritionist',
      quote: 'I recommend this jaggery to all my clients. A healthier alternative with great taste.',
      avatar: '👩‍⚕️'
    }
  ];
}
