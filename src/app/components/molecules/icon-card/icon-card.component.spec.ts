import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconCardComponent } from './icon-card.component';

describe('IconCardComponent', () => {
  let component: IconCardComponent;
  let fixture: ComponentFixture<IconCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IconCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have ionic as default icon type', () => {
    expect(component.iconType).toBe('ionic');
  });

  it('should be clickable by default', () => {
    expect(component.clickable).toBe(true);
  });

  it('should have medium as default title size', () => {
    expect(component.titleSize).toBe('medium');
  });
});
