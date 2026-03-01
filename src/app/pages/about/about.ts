import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  values = [
    {
      icon: '🎯',
      title: 'Quality First',
      description: 'We never compromise on the quality of our products. Each batch is carefully inspected to meet our high standards.'
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      description: 'We work directly with farmers using sustainable practices that protect the environment for future generations.'
    },
    {
      icon: '❤️',
      title: 'Community',
      description: 'We support local farming communities by providing fair prices and helping develop sustainable livelihoods.'
    },
    {
      icon: '🔬',
      title: 'Innovation',
      description: 'While honoring tradition, we continuously innovate to bring you the best jaggery products possible.'
    }
  ];

  timeline = [
    {
      year: '1975',
      title: 'The Beginning',
      description: 'Started as a small family business in rural India, making jaggery using traditional methods.'
    },
    {
      year: '1990',
      title: 'Expansion',
      description: 'Expanded operations and began supplying to local markets while maintaining quality standards.'
    },
    {
      year: '2005',
      title: 'Modernization',
      description: 'Introduced modern hygiene standards while preserving the authentic traditional process.'
    },
    {
      year: '2020',
      title: 'Going Digital',
      description: 'Launched online presence to bring pure jaggery directly to homes across the country.'
    }
  ];

  team = [
    {
      name: 'Ramesh Patel',
      role: 'Founder & CEO',
      avatar: '👨‍💼',
      description: 'Third-generation jaggery maker with 40 years of experience.'
    },
    {
      name: 'Suman Devi',
      role: 'Head of Operations',
      avatar: '👩‍💼',
      description: 'Ensures every product meets our strict quality standards.'
    },
    {
      name: 'Vikram Singh',
      role: 'Farmer Relations',
      avatar: '👨‍🌾',
      description: 'Works directly with our network of sugarcane farmers.'
    }
  ];
}
