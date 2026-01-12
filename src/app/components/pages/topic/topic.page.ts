import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonContent, IonBackButton, IonButtons, IonFab, IonFabButton, IonIcon, ModalController, IonSpinner, IonText } from '@ionic/angular/standalone';
import { ContentIndexService, Topic, Explanation } from '../../core/services/content-index.service';
import { TitleComponent } from '../../atoms/title/title.component';
import { ExplanationCardComponent } from '../../molecules/explanation-card/explanation-card.component';
import { ExplanationModalComponent } from '../../organisms/explanation-modal/explanation-modal.component';

@Component({
  selector: 'bp-topic',
  templateUrl: './topic.page.html',
  styleUrls: ['./topic.page.scss'],
  standalone: true,
  imports: [
    IonSpinner,
    IonText,
    CommonModule,
    IonContent,
    IonBackButton,
    IonButtons,
    IonFab,
    IonFabButton,
    IonIcon,
    TitleComponent,
    ExplanationCardComponent
]
})
export class TopicPage implements OnInit {
  @ViewChild(IonContent, { static: false }) content!: IonContent;

  categoryId: string = '';
  topicId: string = '';
  topic?: Topic;
  showStickyToolbar: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private contentIndex: ContentIndexService,
    private modalController: ModalController
  ) {}

  ngOnInit() {
    this.categoryId = this.route.snapshot.paramMap.get('categoryId') || '';
    this.topicId = this.route.snapshot.paramMap.get('topicId') || '';
    this.loadTopic();
  }

  ionViewWillEnter() {
    // Reset scroll position when entering the page
    this.showStickyToolbar = false;
    this.content?.scrollToTop(0);
  }

  loadTopic() {
    this.contentIndex.getTopic(this.categoryId, this.topicId).subscribe(topic => {
      this.topic = topic;
    });
  }

  getLanguageFromTopic(): string {
    return this.topicId || 'javascript';
  }

  async openExplanation(explanation: Explanation) {
    const modal = await this.modalController.create({
      component: ExplanationModalComponent,
      componentProps: {
        explanation: explanation,
        language: this.getLanguageFromTopic()
      },
      cssClass: 'explanation-modal-wrapper',
      backdropDismiss: true
    });

    await modal.present();
  }

  onScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.showStickyToolbar = scrollTop > 100;
  }

  scrollToTop() {
    this.content.scrollToTop(300);
  }
}
