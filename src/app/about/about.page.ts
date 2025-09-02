import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Students } from '../services/students';

import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonList, IonItem, IonLabel, IonButtons, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonList, IonItem, IonLabel, IonButtons,
  ],
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
})
export class AboutPage {
  constructor(public students: Students) {
    console.log('Student list:', this.students.studentList());
  }
}
