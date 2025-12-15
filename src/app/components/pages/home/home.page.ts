import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonCol, IonContent, IonGrid, IonHeader, IonReorder, IonRow, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { TextComponent } from "../../atoms/text/text.component";
import { TitleComponent } from "../../atoms/title/title.component";
import { CodeBlockComponent } from "../../molecules/code-block/code-block.component";

@Component({
  selector: 'bp-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonRow, IonReorder, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, CommonModule, FormsModule, TitleComponent, TextComponent, CodeBlockComponent, IonGrid, IonCol]
})
export class HomePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  goToDemo() {
    this.router.navigate(['/demo']);
  }

}
