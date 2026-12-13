import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    delete document.documentElement.dataset['theme'];
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.home-link')?.textContent).toContain('DemoRoom');
  });

  it('starts in dark mode and switches between themes', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const toggle = fixture.nativeElement.querySelector('input[type="checkbox"]') as HTMLInputElement;

    expect(toggle.checked).toBe(true);
    expect(document.documentElement.dataset['theme']).toBe('dark');

    toggle.click();
    await fixture.whenStable();
    expect(document.documentElement.dataset['theme']).toBe('light');

    toggle.click();
    await fixture.whenStable();
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });
});
