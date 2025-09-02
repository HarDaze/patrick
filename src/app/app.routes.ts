import { Routes } from '@angular/router';
import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  selector: 'app-home',
  template: `
    <ion-content class="ion-padding">
      <h1>Home Page</h1>
    </ion-content>
  `,
  imports: [IonContent],
})
export class HomePage {}

@Component({
  standalone: true,
  selector: 'app-about',
  template: `
    <ion-content class="ion-padding">
      <h1>About Page</h1>
    </ion-content>
  `,
  imports: [IonContent],
})
export class AboutPage {}

export const routes: Routes = [
  { path: '', component: HomePage },   // default route
  { path: 'about', component: AboutPage },
];
