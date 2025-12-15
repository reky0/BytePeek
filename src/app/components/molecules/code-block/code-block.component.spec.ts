import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeBlockComponent } from './code-block.component';

describe('CodeBlockComponent', () => {
  let component: CodeBlockComponent;
  let fixture: ComponentFixture<CodeBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeBlockComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CodeBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the language', () => {
    component.language = 'typescript';
    fixture.detectChanges();
    const languageElement = fixture.nativeElement.querySelector('.code-block__language');
    expect(languageElement.textContent).toContain('typescript');
  });

  it('should display the code', () => {
    const testCode = 'const hello = "world";';
    component.code = testCode;
    fixture.detectChanges();
    const codeElement = fixture.nativeElement.querySelector('code');
    expect(codeElement.textContent).toBe(testCode);
  });

  it('should have copy button', () => {
    fixture.detectChanges();
    const copyButton = fixture.nativeElement.querySelector('.code-block__copy-btn');
    expect(copyButton).toBeTruthy();
  });
});
