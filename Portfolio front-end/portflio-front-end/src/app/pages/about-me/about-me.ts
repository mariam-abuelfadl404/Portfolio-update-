import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AboutService, aboutData } from '../../services/about';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './about-me.html',
  styleUrls: ['./about-me.css']
})
export class AboutMe {
  about?: aboutData = {
    desc: '', services: [], cv: '', edu: [],
    _id: ''
  };
  isEditing = false;

  constructor(private aboutService: AboutService) {}

  ngOnInit() {
    this.aboutService.getAbout().subscribe({
      next: (data) => {
        this.about = data[0];
      },
      error: (err) => console.error(err)
    });
  }

  saveAbout() {
    if (this.about) {
      this.aboutService.updateAbout(this.about._id, this.about).subscribe({
        next: (updated) => {
          this.about = updated;
          this.isEditing = false;
        },
        error: (err) => console.error(err)
      });
    }
  }

  cancelEdit() {
    this.isEditing = false;
    this.ngOnInit();
  }
}
