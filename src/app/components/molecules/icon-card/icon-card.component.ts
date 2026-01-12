import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon, IonGrid, IonRow, IonCol, IonImg } from '@ionic/angular/standalone';
import { CardComponent } from '../../atoms/card/card.component';
import { TitleComponent } from '../../atoms/title/title.component';

export type IconType = 'image' | 'ionic' | 'text';

@Component({
  selector: 'bp-icon-card',
  templateUrl: './icon-card.component.html',
  styleUrls: ['./icon-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonIcon, IonGrid, IonRow, IonCol, IonImg, CardComponent, TitleComponent]
})
export class IconCardComponent {
  @Input() iconType: IconType = 'ionic';
  @Input() iconValue: string = '';
  @Input() title: string = '';
  @Input() titleSize: 'small' | 'medium' | 'large' = 'medium';
  @Input() clickable: boolean = true;
}
