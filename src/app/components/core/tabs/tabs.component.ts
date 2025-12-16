import { Component, EnvironmentInjector, inject, OnInit } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { addIcons } from 'ionicons';
import { homeOutline, home, searchOutline, search, heartOutline, heart, settingsOutline, settings } from 'ionicons/icons';
import { PlatformService } from '../services/platform.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
  standalone: true,
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel]
})
export class TabsComponent implements OnInit {
  public environmentInjector = inject(EnvironmentInjector);
  platformService: PlatformService = inject(PlatformService);
  router = inject(Router);
  tabsPlacement: string = 'top';
  currentPath: string = '';

  constructor() {
    addIcons({ homeOutline, home, searchOutline, search, heartOutline, heart, settingsOutline, settings });
  }

  ngOnInit() {
    this.tabsPlacement = this.platformService.isTouchDevice() || this.platformService.isHybrid() ? 'bottom' : 'top';

    // Track current route
    this.currentPath = this.router.url;
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.currentPath = event.url;
    });
  }

  isActive(path: string): boolean {
    return this.currentPath === path || this.currentPath.startsWith(path + '/');
  }
}
