// import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
// import { ReactiveFormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { By } from '@angular/platform-browser';
// import { NO_ERRORS_SCHEMA } from '@angular/core';

// import { CourseSearchComponent } from '../course-search/course-search.component';
// import { CourseSearchService } from '../../core/services/course-search.service';
// import { CourseDataService } from '../../core/services/course-data.service';
// import { DurationPipe } from '../../shared/pipes/duration.pipe';

// /**
//  * Integration tests for CourseSearchComponent.
//  * Tests form validation, search flow, and UI interactions end-to-end.
//  */
// describe('CourseSearchComponent (Integration)', () => {
//   let component: CourseSearchComponent;
//   let fixture: ComponentFixture<CourseSearchComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [
//         CourseSearchComponent,
//         CommonModule,
//         ReactiveFormsModule,
//         DurationPipe,
//       ],
//       providers: [CourseSearchService, CourseDataService],
//     }).compileComponents();

//     fixture = TestBed.createComponent(CourseSearchComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create the component', () => {
//     expect(component).toBeTruthy();
//   });

//   // ── Form initialisation ──────────────────────────────────
//   describe('Form Initialisation', () => {
//     it('should initialise the form with empty/null values', () => {
//       expect(component.searchForm).toBeDefined();
//       expect(component.technologyControl.value).toBeFalsy();
//     });

//     it('should render the search input', () => {
//       const input = fixture.debugElement.query(By.css('#technology'));
//       expect(input).toBeTruthy();
//     });

//     it('should render the duration range select', () => {
//       const select = fixture.debugElement.query(By.css('#durationRange'));
//       expect(select).toBeTruthy();
//     });

//     it('should render the level select', () => {
//       const select = fixture.debugElement.query(By.css('#level'));
//       expect(select).toBeTruthy();
//     });

//     it('should render the Search button', () => {
//       const btn = fixture.debugElement.query(By.css('button[type="submit"]'));
//       expect(btn).toBeTruthy();
//     });
//   });

//   // ── Validation ───────────────────────────────────────────
//   describe('Form Validation', () => {
//     it('should show required error when technology is empty and form is submitted', () => {
//       component.searchForm.get('technology')!.markAsTouched();
//       fixture.detectChanges();
//       const error = fixture.debugElement.query(By.css('.field-error'));
//       expect(error).toBeTruthy();
//       expect(error.nativeElement.textContent).toContain('Technology is required');
//     });

//     it('should show minLength error for single character input', () => {
//       component.technologyControl.setValue('A');
//       component.technologyControl.markAsTouched();
//       fixture.detectChanges();
//       const error = fixture.debugElement.query(By.css('.field-error'));
//       expect(error).toBeTruthy();
//       expect(error.nativeElement.textContent).toContain('at least 2 characters');
//     });

//     it('should show invalidTechnologyName error for special characters', () => {
//       component.technologyControl.setValue('Angular@!');
//       component.technologyControl.markAsTouched();
//       fixture.detectChanges();
//       const error = fixture.debugElement.query(By.css('.field-error'));
//       expect(error).toBeTruthy();
//       expect(error.nativeElement.textContent).toContain('letters, numbers');
//     });

//     it('should be valid for a correctly entered technology', () => {
//       component.technologyControl.setValue('Angular');
//       component.technologyControl.markAsTouched();
//       fixture.detectChanges();
//       expect(component.technologyControl.valid).toBeTrue();
//       const error = fixture.debugElement.query(By.css('.field-error'));
//       expect(error).toBeFalsy();
//     });

//     it('should mark all fields as touched when search is submitted with invalid form', () => {
//       const submitBtn = fixture.debugElement.query(By.css('button[type="submit"]'));
//       submitBtn.triggerEventHandler('click', null);
//       fixture.detectChanges();
//       expect(component.technologyControl.touched).toBeTrue();
//     });
//   });

//   // ── Search flow ──────────────────────────────────────────
//   describe('Search Flow', () => {
//     it('should not perform search when form is invalid', fakeAsync(() => {
//       component.onSearch();
//       tick(500);
//       expect(component.hasSearched).toBeFalse();
//     }));

//     it('should set hasSearched=true after valid search', fakeAsync(() => {
//       component.technologyControl.setValue('Angular');
//       component.onSearch();
//       expect(component.hasSearched).toBeTrue();
//       tick(500);
//       fixture.detectChanges();
//     }));

//     it('should populate searchResults after successful search', fakeAsync(() => {
//       component.technologyControl.setValue('Angular');
//       component.onSearch();
//       tick(500);
//       fixture.detectChanges();
//       expect(component.searchResults.length).toBeGreaterThan(0);
//     }));

//     it('should show empty state for unknown technology', fakeAsync(() => {
//       component.technologyControl.setValue('COBOL9999');
//       component.onSearch();
//       tick(500);
//       fixture.detectChanges();
//       expect(component.searchResults.length).toBe(0);
//       const emptyState = fixture.debugElement.query(By.css('.empty-state'));
//       expect(emptyState).toBeTruthy();
//     }));
//   });

//   // ── Clear / Reset ────────────────────────────────────────
//   describe('Clear / Reset', () => {
//     it('should reset form and results on clear', fakeAsync(() => {
//       component.technologyControl.setValue('Angular');
//       component.onSearch();
//       tick(500);
//       fixture.detectChanges();

//       component.onClear();
//       fixture.detectChanges();

//       expect(component.technologyControl.value).toBeFalsy();
//       expect(component.searchResults).toEqual([]);
//       expect(component.hasSearched).toBeFalse();
//     }));
//   });

//   // ── Course detail drawer ─────────────────────────────────
//   describe('Course Detail Drawer', () => {
//     it('should open drawer when a course card is selected', fakeAsync(() => {
//       component.technologyControl.setValue('Angular');
//       component.onSearch();
//       tick(500);
//       fixture.detectChanges();

//       expect(component.searchResults.length).toBeGreaterThan(0);
//       component.onCourseSelect(component.searchResults[0]);
//       fixture.detectChanges();

//       expect(component.selectedCourse).toBeTruthy();
//       const drawer = fixture.debugElement.query(By.css('.detail-drawer'));
//       expect(drawer).toBeTruthy();
//     }));

//     it('should close drawer when same course is clicked again (toggle)', fakeAsync(() => {
//       component.technologyControl.setValue('Angular');
//       component.onSearch();
//       tick(500);
//       fixture.detectChanges();

//       const course = component.searchResults[0];
//       component.onCourseSelect(course);
//       component.onCourseSelect(course); // toggle off
//       fixture.detectChanges();

//       expect(component.selectedCourse).toBeNull();
//     }));
//   });

//   // ── Delete course ────────────────────────────────────────
//   // describe('Delete Course', () => {
//   //   it('should remove a course from results after deletion', fakeAsync(() => {
//   //     component.technologyControl.setValue('Angular');
//   //     component.onSearch();
//   //     tick(500);
//   //     fixture.detectChanges();

//   //     const countBefore = component.searchResults.length;
//   //     const targetId = component.searchResults[0].id;
//   //     component.onDeleteCourse(targetId);
//   //     tick(500);
//   //     fixture.detectChanges();

//   //     expect(component.searchResults.length).toBe(countBefore - 1);
//   //     expect(component.searchResults.find(c => c.id === targetId)).toBeUndefined();
//   //   }));
//   // });

//   // ── getLevelClass ────────────────────────────────────────
//   describe('getLevelClass()', () => {
//     it('should return correct CSS class for each level', () => {
//       const { CourseLevelEnum } = require('../../core/models/course.model');
//       expect(component.getLevelClass(CourseLevelEnum.BEGINNER)).toBe('level-beginner');
//       expect(component.getLevelClass(CourseLevelEnum.INTERMEDIATE)).toBe('level-intermediate');
//       expect(component.getLevelClass(CourseLevelEnum.ADVANCED)).toBe('level-advanced');
//     });
//   });
// });
