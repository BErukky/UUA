import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { WorkspaceComponent } from './components/workspace/workspace.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'workspace', component: WorkspaceComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
