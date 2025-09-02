import { Component } from '@angular/core';
import {
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonMenu,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonRouterOutlet
} from '@ionic/angular/standalone';
import { NavigationComponent } from './components/navigation/navigation.component';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    IonApp,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonMenu,
    IonButtons,
    IonMenuButton,
    IonContent,
    IonRouterOutlet,
    NavigationComponent
  ],
})
export class AppComponent {}
