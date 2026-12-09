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

  it('should render the Russian artist wordmark and navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.wordmark-name')?.textContent).toContain('симон слуцкин');
    expect(compiled.querySelector('nav')?.textContent).toContain('Авторская галерея');
    expect(compiled.querySelector('nav')?.textContent).toContain('Внешняя галерея');
    expect(compiled.querySelector('nav')?.textContent).toContain('Мастерская');
    expect(compiled.querySelector('.footer-contact')?.getAttribute('href')).toBe(
      'mailto:simonslutskin@mail.ru',
    );
    expect(compiled.querySelector('.footer-legal-link')?.getAttribute('href')).toBe('/legal');
    expect(compiled.querySelector('.footer-copyright')?.textContent).toContain('правообладателям');
  });
});
