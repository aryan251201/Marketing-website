import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  isSubmitting = signal(false);
  isSubmitted = signal(false);

  contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      details: ['123 Sugar Lane', 'Sweet City, Maharashtra', 'India - 400001']
    },
    {
      icon: '📞',
      title: 'Phone',
      details: ['+91 98765 43210', '+91 12345 67890']
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['hello@jaggery.com', 'support@jaggery.com']
    },
    {
      icon: '🕐',
      title: 'Working Hours',
      details: ['Mon - Sat: 9:00 AM - 6:00 PM', 'Sunday: Closed']
    }
  ];

  subjects = [
    'General Inquiry',
    'Product Information',
    'Bulk Orders',
    'Feedback',
    'Partnership',
    'Other'
  ];

  onSubmit() {
    this.isSubmitting.set(true);
    
    // Simulate form submission
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.isSubmitted.set(true);
      
      // Reset form
      this.formData = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };
    }, 1500);
  }

  resetForm() {
    this.isSubmitted.set(false);
  }
}
