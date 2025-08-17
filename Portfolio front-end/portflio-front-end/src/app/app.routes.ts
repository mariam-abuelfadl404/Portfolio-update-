import { Routes , RouterModule} from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { AboutMe } from './pages/about-me/about-me';
import { ContactMe } from './pages/contact-me/contact-me';
import { Projects } from './pages/projects/projects';

export const routes: Routes = [
  // {path:'',''}
  {path:'home', component:Home},
  {path:'about',component:AboutMe},
  {path:"contact",component:ContactMe},
  {path:"projects",component:Projects},
  {path:'**',component:NotFound},
];
