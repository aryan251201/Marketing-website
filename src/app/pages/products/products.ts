import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [RouterLink, CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  selectedCategory = signal('all');

  categories = [
    { id: 'all', label: 'All Products' },
    { id: 'block', label: 'Block Jaggery' },
    { id: 'powder', label: 'Powder' },
    { id: 'liquid', label: 'Liquid' },
    { id: 'specialty', label: 'Specialty' }
  ];

  products = [
    {
      id: 1,
      name: 'Organic Block Jaggery',
      category: 'block',
      description: 'Traditional solid jaggery blocks made from pure sugarcane',
      image: '🧱',
      price: 299,
      weight: '500g',
      features: ['100% Organic', 'No Preservatives', 'Rich in Iron'],
      isNew: false,
      isBestSeller: true
    },
    {
      id: 2,
      name: 'Premium Jaggery Powder',
      category: 'powder',
      description: 'Fine powder form for easy use in cooking and beverages',
      image: '✨',
      price: 349,
      weight: '400g',
      features: ['Easy to Use', 'Dissolves Quickly', 'Perfect for Tea'],
      isNew: true,
      isBestSeller: false
    },
    {
      id: 3,
      name: 'Palm Jaggery',
      category: 'specialty',
      description: 'Premium jaggery derived from palm trees',
      image: '🌴',
      price: 399,
      weight: '350g',
      features: ['Low Glycemic Index', 'Rich Minerals', 'Unique Flavor'],
      isNew: false,
      isBestSeller: true
    },
    {
      id: 4,
      name: 'Liquid Jaggery Syrup',
      category: 'liquid',
      description: 'Ready-to-use liquid form for instant sweetening',
      image: '🍯',
      price: 329,
      weight: '500ml',
      features: ['Ready to Use', 'Perfect for Desserts', 'Natural Sweetener'],
      isNew: true,
      isBestSeller: false
    },
    {
      id: 5,
      name: 'Ginger Jaggery',
      category: 'specialty',
      description: 'Infused with natural ginger for added health benefits',
      image: '🫚',
      price: 379,
      weight: '300g',
      features: ['Cold Relief', 'Immunity Boost', 'Aromatic'],
      isNew: false,
      isBestSeller: false
    },
    {
      id: 6,
      name: 'Date Palm Jaggery',
      category: 'specialty',
      description: 'Rare winter delicacy from date palm sap',
      image: '🌴',
      price: 599,
      weight: '250g',
      features: ['Seasonal Special', 'Premium Quality', 'Limited Edition'],
      isNew: false,
      isBestSeller: true
    },
    {
      id: 7,
      name: 'Jaggery Cubes',
      category: 'block',
      description: 'Pre-cut cubes for convenient portion control',
      image: '🟫',
      price: 319,
      weight: '450g',
      features: ['Pre-portioned', 'Tea Ready', 'Travel Friendly'],
      isNew: true,
      isBestSeller: false
    },
    {
      id: 8,
      name: 'Spiced Jaggery Mix',
      category: 'powder',
      description: 'Blend of jaggery with traditional spices',
      image: '🌶️',
      price: 359,
      weight: '350g',
      features: ['Cardamom Infused', 'Digestive Aid', 'Festive Favorite'],
      isNew: false,
      isBestSeller: false
    }
  ];

  setCategory(categoryId: string) {
    this.selectedCategory.set(categoryId);
  }

  get filteredProducts() {
    if (this.selectedCategory() === 'all') {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory());
  }
}
