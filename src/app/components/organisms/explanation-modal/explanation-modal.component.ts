import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonChip, IonSpinner, IonText } from '@ionic/angular/standalone';
import { ModalController } from '@ionic/angular/standalone';
import { MarkdownModule } from 'ngx-markdown';
import { ContentIndexService, Explanation } from '../../core/services/content-index.service';
import { TitleComponent } from '../../atoms/title/title.component';
import { CodeBlockComponent } from '../../molecules/code-block/code-block.component';

@Component({
  selector: 'bp-explanation-modal',
  templateUrl: './explanation-modal.component.html',
  styleUrls: ['./explanation-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonChip,
    IonSpinner,
    IonText,
    TitleComponent,
    MarkdownModule,
    CodeBlockComponent
  ]
})
export class ExplanationModalComponent implements OnInit {
  @Input() explanation!: Explanation;
  @Input() language: string = 'javascript';

  markdownContent: string = '';
  isLoading: boolean = true;
  contentSections: Array<{ type: 'markdown' | 'code'; content?: string; language?: string; code?: string }> = [];

  constructor(
    private modalController: ModalController,
    private contentIndex: ContentIndexService
  ) {}

  ngOnInit() {
    this.loadMarkdownContent();
  }

  loadMarkdownContent() {
    this.isLoading = true;
    this.contentIndex.getExplanationContent(this.explanation.mdFile)
      .subscribe({
        next: (content) => {
          this.processMarkdownContent(content);
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading markdown:', error);
          this.markdownContent = `# Error\n\nCould not load content for ${this.explanation.title}`;
          this.isLoading = false;
        }
      });
  }

  private processMarkdownContent(content: string) {
    this.contentSections = [];

    // Split content by code blocks
    const codeBlockRegex = /```([a-zA-Z0-9]*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      // Add markdown section before this code block
      const markdownSection = content.substring(lastIndex, match.index).trim();
      if (markdownSection) {
        this.contentSections.push({ type: 'markdown', content: markdownSection });
      }

      // Add code block section
      const language = match[1] || 'plaintext';
      const code = match[2].trim();

      console.log('Code block:', { language, codeLength: code.length, preview: code.substring(0, 50) });

      this.contentSections.push({ type: 'code', language, code });

      lastIndex = match.index + match[0].length;
    }

    // Add remaining markdown after last code block
    const remainingMarkdown = content.substring(lastIndex).trim();
    if (remainingMarkdown) {
      this.contentSections.push({ type: 'markdown', content: remainingMarkdown });
    }

    console.log('Content sections:', this.contentSections.length, this.contentSections);
  }

  dismiss() {
    this.modalController.dismiss();
  }
}
