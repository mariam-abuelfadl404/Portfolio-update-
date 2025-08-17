import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Hero, HeroSection } from '../../services/hero';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  heroSection?: HeroSection;
  editMode = false;
  updatedData: Partial<HeroSection> = {};

  constructor(private heroService: Hero) {}

  ngOnInit(): void {
    this.loadHeroSection();
  }

  loadHeroSection(): void {
    this.heroService.getHeroSection().subscribe({
      next: (data) => {
        this.heroSection = data[0];
        // Create a deep copy to avoid reference issues
        this.updatedData = {
          img: this.heroSection?.img || '',
          greet: this.heroSection?.greet || '',
          desc: this.heroSection?.desc || ''
        };
      },
      error: (err) => {
        console.error('Error loading hero section:', err);
        // You can add user-friendly error handling here
      }
    });
  }

  saveChanges(): void {
    if (!this.heroSection) {
      console.error('No hero section data available');
      return;
    }

    // Validate that required fields are not empty
    if (!this.updatedData.greet?.trim() || !this.updatedData.desc?.trim()) {
      console.error('Greeting and description are required');
      // You can add user feedback here
      return;
    }

    this.heroService.updateHeroSection(this.heroSection._id, this.updatedData).subscribe({
      next: (updated) => {
        this.heroSection = updated;
        this.editMode = false;
        console.log('Hero section updated successfully');
      },
      error: (err) => {
        console.error('Error updating hero section:', err);
        // You can add user-friendly error handling here
      }
    });
  }

  cancelEdit(): void {
    // Reset the form data to original values
    if (this.heroSection) {
      this.updatedData = {
        img: this.heroSection.img,
        greet: this.heroSection.greet,
        desc: this.heroSection.desc
      };
    }
    this.editMode = false;
  }
}
