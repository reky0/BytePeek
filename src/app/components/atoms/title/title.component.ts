import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonText } from '@ionic/angular/standalone';

export type TitleSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'bp-title',
  templateUrl: './title.component.html',
  styleUrls: ['./title.component.scss'],
  standalone: true,
  imports: [CommonModule, IonText]
})
export class TitleComponent {
  @Input() size: TitleSize = 'medium';
  @Input() text: string = '';

  get sizeClass(): string {
    return `title--${this.size}`;
  }
}
