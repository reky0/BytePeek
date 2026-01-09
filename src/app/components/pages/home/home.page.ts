import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonCol, IonContent, IonGrid, IonReorder, IonRouterOutlet, IonRow, IonSearchbar } from '@ionic/angular/standalone';
import { RangePipe } from "../../../helpers/range.pipe";
import { TextComponent } from "../../atoms/text/text.component";
import { TitleComponent } from "../../atoms/title/title.component";
import { CodeBlockComponent } from "../../molecules/code-block/code-block.component";
import { IconCardComponent } from "../../molecules/icon-card/icon-card.component";
import { ThemeDetectorService } from "../../core/services/theme-detector.service";

@Component({
  selector: 'bp-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonRouterOutlet, IonRow, IonReorder, IonContent, IonButton, IonSearchbar, CommonModule, FormsModule, TitleComponent, TextComponent, CodeBlockComponent, IonGrid, IonCol, IconCardComponent, RangePipe]
})
export class HomePage implements OnInit {

  programmingLanguages = [
    { name: 'Markdown', icon: 'markdown/markdown-original.svg', iconDark: 'markdown/markdown-original-dark.svg' },
    { name: 'Bash', icon: 'bash/bash-original.svg', iconDark: 'bash/bash-plain-dark.svg' },
    { name: 'Git', icon: 'git/git-original.svg' },
    { name: 'Docker', icon: 'docker/docker-original.svg' },
    { name: 'Python', icon: 'python/python-original.svg' },
    { name: 'Java', icon: 'java/java-original.svg' },
    { name: 'HTML5', icon: 'html5/html5-original.svg' },
    { name: 'CSS3', icon: 'css3/css3-original.svg' },
    { name: 'HTTP', icon: 'http/http-original.svg', iconDark: 'http/http-original-dark.svg' },
    { name: 'Networking', icon: 'networking/networking-original.svg', iconDark: 'networking/networking-original-dark.svg' },
  ];

  constructor(
    private router: Router,
    private themeDetector: ThemeDetectorService
  ) {
  }

  ngOnInit() {
  }

  getIconForCategory(category: any): string {
    // If dark mode is active and a dark variant exists, use it
    if (this.themeDetector.isDarkMode() && category.iconDark) {
      return 'assets/icon/dev/' + category.iconDark;
    }
    // Otherwise use the default icon
    return 'assets/icon/dev/' + category.icon;
  }

  goToDemo() {
    this.router.navigate(['/demo']);
  }

}
