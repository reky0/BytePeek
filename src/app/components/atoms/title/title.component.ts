import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type TitleSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'app-title',
  templateUrl: './title.component.html',
  styleUrls: ['./title.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class TitleComponent {
  @Input() size: TitleSize = 'medium';
  @Input() text: string = '';

  get sizeClass(): string {
    return `title--${this.size}`;
  }
}
