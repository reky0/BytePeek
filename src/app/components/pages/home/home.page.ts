import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonCol, IonContent, IonGrid, IonRow, IonSearchbar } from '@ionic/angular/standalone';
import { TitleComponent } from "../../atoms/title/title.component";
import { IconCardComponent } from "../../molecules/icon-card/icon-card.component";
import { ThemeDetectorService } from "../../core/services/theme-detector.service";
import { ContentIndexService, Category, Topic } from "../../core/services/content-index.service";

@Component({
  selector: 'bp-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonRow, IonContent, IonButton, IonSearchbar, CommonModule, FormsModule, TitleComponent, IonGrid, IonCol, IconCardComponent]
})
export class HomePage implements OnInit {

  categories: Category[] = [];
  allTopics: { topic: Topic; category: Category; icon?: string; iconDark?: string }[] = [];

  // Icon mapping for topics
  topicIcons: { [key: string]: { icon: string; iconDark?: string } } = {
    'python': { icon: 'python/python-original.svg' },
    'java': { icon: 'java/java-original.svg' },
    'bash': { icon: 'bash/bash-original.svg', iconDark: 'bash/bash-plain-dark.svg' },
    'markdown': { icon: 'markdown/markdown-original.svg', iconDark: 'markdown/markdown-original-dark.svg' },
    'git': { icon: 'git/git-original.svg' },
    'docker': { icon: 'docker/docker-original.svg' },
    'html': { icon: 'html5/html5-original.svg' },
    'css': { icon: 'css3/css3-original.svg' },
    'http': { icon: 'http/http-original.svg', iconDark: 'http/http-original-dark.svg' },
  };

  constructor(
    private router: Router,
    private themeDetector: ThemeDetectorService,
    private contentIndex: ContentIndexService
  ) {
  }

  ngOnInit() {
    this.loadContent();
  }

  loadContent() {
    this.contentIndex.getCategories().subscribe(categories => {
      this.categories = categories;

      // Flatten all topics with their category info and icons
      this.allTopics = [];
      categories.forEach(category => {
        category.topics.forEach(topic => {
          const iconInfo = this.topicIcons[topic.topicId.toLowerCase()];
          this.allTopics.push({
            topic,
            category,
            icon: iconInfo?.icon,
            iconDark: iconInfo?.iconDark
          });
        });
      });
    });
  }

  getIconForTopic(topicItem: any): string {
    // If dark mode is active and a dark variant exists, use it
    if (this.themeDetector.isDarkMode() && topicItem.iconDark) {
      return 'assets/icon/dev/' + topicItem.iconDark;
    }
    // Otherwise use the default icon or fallback
    return topicItem.icon ? 'assets/icon/dev/' + topicItem.icon : 'assets/icon/dev/default.svg';
  }

  navigateToTopic(topicItem: any) {
    this.router.navigate(['/', topicItem.category.categoryId, topicItem.topic.topicId]);
  }

  goToDemo() {
    this.router.navigate(['/demo']);
  }

}
