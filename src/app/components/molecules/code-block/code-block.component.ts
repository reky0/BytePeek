import { Component, Input, signal, OnChanges, SimpleChanges, SecurityContext } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { IonButton, IonIcon, IonCard, IonCardHeader, IonCardContent, IonLabel } from '@ionic/angular/standalone';
import { copyOutline, checkmarkOutline } from 'ionicons/icons';
import { Clipboard } from '@capacitor/clipboard';
import hljs from 'highlight.js';

@Component({
  selector: 'bp-code-block',
  templateUrl: './code-block.component.html',
  styleUrls: ['./code-block.component.scss'],
  standalone: true,
  imports: [CommonModule, IonButton, IonIcon, IonCard, IonCardHeader, IonCardContent, IonLabel]
})
export class CodeBlockComponent implements OnChanges {
  @Input() language: string = 'plaintext';
  @Input() code: string = '';

  highlightedCode = signal<SafeHtml>('');
  isCopied = signal(false);
  copyIcon = copyOutline;
  checkIcon = checkmarkOutline;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['code'] || changes['language']) {
      this.highlightCode();
    }
  }

  private highlightCode(): void {
    if (!this.code) {
      this.highlightedCode.set('');
      return;
    }

    try {
      let highlighted: string;

      if (this.language && this.language !== 'plaintext') {
        highlighted = hljs.highlight(this.code, { language: this.language }).value;
      } else {
        highlighted = hljs.highlightAuto(this.code).value;
      }

      // Use bypassSecurityTrustHtml instead of sanitize to preserve HTML formatting
      const trustedHtml = this.sanitizer.bypassSecurityTrustHtml(highlighted);
      this.highlightedCode.set(trustedHtml);
    } catch (error) {
      console.error('Syntax highlighting error:', error);
      this.highlightedCode.set(this.sanitizer.bypassSecurityTrustHtml(this.code));
    }
  }

  async copyToClipboard(): Promise<void> {
    try {
      await Clipboard.write({
        string: this.code
      });

      this.isCopied.set(true);

      setTimeout(() => {
        this.isCopied.set(false);
      }, 2000);
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
    }
  }
}
