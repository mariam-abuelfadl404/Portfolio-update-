import { Component, signal } from '@angular/core';
import { provideRouter, RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
// import { Home } from './pages/home/home';
// import { AboutMe } from './pages/about-me/about-me';
// import { Projects } from './pages/projects/projects';
// import { ContactMe } from './pages/contact-me/contact-me';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('protflio-front-end');

}



