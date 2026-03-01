import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-benefits',
  imports: [RouterLink],
  templateUrl: './benefits.html',
  styleUrl: './benefits.scss',
})
export class Benefits {
  healthBenefits = [
    {
      icon: '💪',
      title: 'Rich in Iron',
      description: 'Helps prevent anemia and boosts hemoglobin levels. Just 10g of jaggery contains about 0.3mg of iron.',
      highlight: '0.3mg iron per 10g'
    },
    {
      icon: '⚡',
      title: 'Instant Energy',
      description: 'Complex carbohydrates provide sustained energy without the crash associated with refined sugar.',
      highlight: 'Sustained release'
    },
    {
      icon: '🦴',
      title: 'Bone Health',
      description: 'Contains calcium and phosphorus essential for maintaining strong bones and teeth.',
      highlight: '40-100mg calcium'
    },
    {
      icon: '🫁',
      title: 'Respiratory Health',
      description: 'Traditional remedy for respiratory issues. Helps cleanse lungs and prevent respiratory problems.',
      highlight: 'Natural cleanser'
    },
    {
      icon: '🧘',
      title: 'Digestive Aid',
      description: 'Stimulates digestive enzymes and helps in proper digestion. Often consumed after meals.',
      highlight: 'Better digestion'
    },
    {
      icon: '🛡️',
      title: 'Immunity Boost',
      description: 'Rich in antioxidants and minerals that strengthen the immune system naturally.',
      highlight: 'Natural immunity'
    }
  ];

  nutritionFacts = [
    { nutrient: 'Calories', value: '383', unit: 'kcal' },
    { nutrient: 'Carbohydrates', value: '98', unit: 'g' },
    { nutrient: 'Protein', value: '0.4', unit: 'g' },
    { nutrient: 'Iron', value: '11', unit: 'mg' },
    { nutrient: 'Magnesium', value: '70-90', unit: 'mg' },
    { nutrient: 'Potassium', value: '1050', unit: 'mg' },
    { nutrient: 'Calcium', value: '40-100', unit: 'mg' },
    { nutrient: 'Phosphorus', value: '20-90', unit: 'mg' }
  ];

  comparisons = [
    { feature: 'Processing', jaggery: 'Minimal, natural', sugar: 'Highly processed' },
    { feature: 'Nutrients', jaggery: 'Retains minerals', sugar: 'Stripped of nutrients' },
    { feature: 'Digestion', jaggery: 'Easy to digest', sugar: 'Can cause issues' },
    { feature: 'Glycemic Index', jaggery: 'Lower (84.4)', sugar: 'Higher (100)' },
    { feature: 'Calories', jaggery: '383/100g', sugar: '400/100g' },
    { feature: 'Iron Content', jaggery: '11mg/100g', sugar: '0.01mg/100g' }
  ];

  faqs = [
    {
      question: 'Is jaggery better than sugar?',
      answer: 'Yes, jaggery is considered healthier as it retains minerals and nutrients that are stripped away during sugar refining. It also has a lower glycemic index.'
    },
    {
      question: 'Can diabetics consume jaggery?',
      answer: 'While jaggery is healthier than sugar, it still contains natural sugars. Diabetics should consume it in moderation and consult their doctor.'
    },
    {
      question: 'How much jaggery can I consume daily?',
      answer: 'For a healthy adult, 10-15 grams per day is generally considered safe. However, this can vary based on individual health conditions.'
    },
    {
      question: 'What is the best time to eat jaggery?',
      answer: 'Jaggery is traditionally consumed after meals to aid digestion. It can also be taken with warm water in the morning for detox benefits.'
    }
  ];
}
