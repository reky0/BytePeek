import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextComponent } from './text.component';

describe('TextComponent', () => {
  let component: TextComponent;
  let fixture: ComponentFixture<TextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply short type class by default', () => {
    const textElement = fixture.nativeElement.querySelector('.text');
    expect(textElement.classList.contains('text--short')).toBeTruthy();
  });

  it('should apply the specified type class', () => {
    component.type = 'long';
    fixture.detectChanges();
    const textElement = fixture.nativeElement.querySelector('.text');
    expect(textElement.classList.contains('text--long')).toBeTruthy();
  });

  it('should render text from content projection', () => {
    fixture.nativeElement.innerHTML = '<bp-text>Sample text content</bp-text>';
    fixture.detectChanges();
    const textElement = fixture.nativeElement.querySelector('.text');
    expect(textElement.textContent).toContain('Sample text content');
  });
});
