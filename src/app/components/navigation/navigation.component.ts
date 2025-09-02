import { Component } from '@angular/core';
import { IonList, IonItem } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [IonList, IonItem, RouterLink],
  template: `
    <ion-list>
      <ion-item routerLink="/">Home</ion-item>
      <ion-item routerLink="/about">About</ion-item>
    </ion-list>
  `,
})
export class NavigationComponent {}
