import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonChip } from '@ionic/angular/standalone';
import { CardComponent } from '../../atoms/card/card.component';
import { TitleComponent } from '../../atoms/title/title.component';
import { TextComponent } from '../../atoms/text/text.component';
import { CodeBlockComponent } from '../code-block/code-block.component';

@Component({
  selector: 'bp-explanation-card',
  templateUrl: './explanation-card.component.html',
  styleUrls: ['./explanation-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonChip, CardComponent, TitleComponent, TextComponent, CodeBlockComponent]
})
export class ExplanationCardComponent {
  @Input() title: string = '';
  @Input() text: string = '';
  @Input() code?: string;
  @Input() language: string = 'plaintext';
  @Input() clickable: boolean = true;
  @Input() tags?: string[];

  onChipClick(event: Event): void {
    event.stopPropagation();
  }
}
