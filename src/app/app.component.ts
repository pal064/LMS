import { Component } from '@angular/core';
import { CourseSearchComponent } from './features/course-search/course-search.component';

/**
 * AppComponent — Root shell component.
 * Single Responsibility: bootstraps the application and hosts the top-level feature.
 * Uses standalone component architecture (Angular 17) — no NgModule required.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CourseSearchComponent],
  template: `
    <main role="main" aria-label="LearnSphere LMS Application">
      <app-course-search></app-course-search>
    </main>
  `,
  styles: [`
    main {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
  `],
})
export class AppComponent {
  readonly title = 'lms-app';
}