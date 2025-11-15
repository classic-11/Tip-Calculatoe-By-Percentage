import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { appRouter } from './app.routes';

bootstrapApplication(AppComponent, {
  providers: [appRouter, provideAnimations()]
}).catch(err => console.error(err));
