import { AfterViewInit, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[animate-on-scroll]'
})
export class AnimateOnScrollDirective implements AfterViewInit {
  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const element = this.el.nativeElement;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          element.classList.add('visible');
          observer.unobserve(element);
        }
      });
    }, { threshold: 0.1 });
    observer.observe(element);
  }
}
