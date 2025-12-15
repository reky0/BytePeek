import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TitleComponent } from './title.component';

describe('TitleComponent', () => {
  let component: TitleComponent;
  let fixture: ComponentFixture<TitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TitleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply medium size class by default', () => {
    const titleElement = fixture.nativeElement.querySelector('.title');
    expect(titleElement.classList.contains('title--medium')).toBeTruthy();
  });

  it('should apply the specified size class', () => {
    component.size = 'large';
    fixture.detectChanges();
    const titleElement = fixture.nativeElement.querySelector('.title');
    expect(titleElement.classList.contains('title--large')).toBeTruthy();
  });

  it('should render text from content projection', () => {
    fixture.nativeElement.innerHTML = '<app-title>My Title</app-title>';
    fixture.detectChanges();
    const titleElement = fixture.nativeElement.querySelector('.title');
    expect(titleElement.textContent).toContain('My Title');
  });
});
