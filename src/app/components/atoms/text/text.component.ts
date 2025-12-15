import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type TextType = 'short' | 'long';

@Component({
  selector: 'bp-text',
  templateUrl: './text.component.html',
  styleUrls: ['./text.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class TextComponent {
  @Input() type: TextType = 'short';

  get typeClass(): string {
    return `text--${this.type}`;
  }
}
