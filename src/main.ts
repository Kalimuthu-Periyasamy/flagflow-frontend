import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { Dashboard } from './app/features/dashboard/dashboard';

bootstrapApplication(Dashboard, {providers:[provideHttpClient()]}).catch(console.error);
