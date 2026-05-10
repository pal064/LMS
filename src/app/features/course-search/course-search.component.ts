import {
  Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef
} from '@angular/core';
import {
  FormBuilder, FormGroup, Validators, ReactiveFormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { CourseSearchService } from '../../core/services/course-search.service';
import { CourseDataService } from '../../core/services/course-data.service';
import {
  Course, CourseSearchCriteria, CourseLevelEnum,
  DURATION_RANGES, TECHNOLOGIES
} from '../../core/models/course.model';
import { LmsValidators } from '../../shared/validators/lms.valiator';
import { DurationPipe } from '../../shared/pipes/duration.pipe';

@Component({
  selector: 'app-course-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DurationPipe],
  templateUrl: './course-search.component.html',
  styleUrls: ['./course-search.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseSearchComponent implements OnInit, OnDestroy {
  searchForm!: FormGroup;
  searchResults: Course[] = [];
  isLoading = false;
  hasSearched = false;
  errorMessage = '';
  selectedCourse: Course | null = null;

  readonly durationRanges = DURATION_RANGES;
  readonly technologies = TECHNOLOGIES;
  readonly levelOptions = Object.values(CourseLevelEnum);
  readonly CourseLevelEnum = CourseLevelEnum;

  private readonly destroy$ = new Subject<void>();
course: any;

  constructor(
    private readonly fb: FormBuilder,
    private readonly courseSearchService: CourseSearchService,
    private readonly courseDataService: CourseDataService,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.searchForm = this.fb.group({
      technology: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
          LmsValidators.technologyName(),
          LmsValidators.minLengthTrimmed(2),
        ],
      ],
      durationRange: [null],
      level: [null],
    });
  }

  get technologyControl() {
    return this.searchForm.get('technology')!;
  }

  get durationRangeControl() {
    return this.searchForm.get('durationRange')!;
  }

  getTechnologyError(): string {
    const ctrl = this.technologyControl;
    if (!ctrl.touched) return '';
    if (ctrl.hasError('required')) return 'Technology is required.';
    if (ctrl.hasError('minlength') || ctrl.hasError('minLengthTrimmed'))
      return 'Enter at least 2 characters.';
    if (ctrl.hasError('maxlength')) return 'Maximum 50 characters allowed.';
    if (ctrl.hasError('invalidTechnologyName'))
      return 'Only letters, numbers, spaces, dots, hyphens and # are allowed.';
    return '';
  }

  onSearch(): void {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }
    this.performSearch();
  }

  onClear(): void {
    this.searchForm.reset();
    this.searchResults = [];
    this.hasSearched = false;
    this.selectedCourse = null;
    this.errorMessage = '';
    this.cdr.markForCheck();
  }

  onCourseSelect(course: Course): void {
    this.selectedCourse = this.selectedCourse?.id === course.id ? null : course;
  }

  // onDeleteCourse(courseId: number): void {
  //   this.courseDataService.deleteCourse(courseId)
  //     .pipe(takeUntil(this.destroy$))
  //     .subscribe({
  //       next: () => {
  //         this.searchResults = this.searchResults.filter(c => c.id !== courseId);
  //         if (this.selectedCourse?.id === courseId) this.selectedCourse = null;
  //         this.cdr.markForCheck();
  //       },
  //       error: () => {
  //         this.errorMessage = 'Failed to delete course. Please try again.';
  //         this.cdr.markForCheck();
  //       },
  //     });
  //}

  selectTechnology(tech: string): void {
    this.technologyControl.setValue(tech);
    this.technologyControl.markAsTouched();
  }

  getLevelClass(level: CourseLevelEnum): string {
    const map: Record<CourseLevelEnum, string> = {
      [CourseLevelEnum.BEGINNER]: 'level-beginner',
      [CourseLevelEnum.INTERMEDIATE]: 'level-intermediate',
      [CourseLevelEnum.ADVANCED]: 'level-advanced',
    };
    return map[level] ?? '';
  }

  getStarArray(rating: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  }

  private performSearch(): void {
    this.isLoading = true;
    this.hasSearched = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    const { technology, durationRange, level } = this.searchForm.value;
    const selectedRange = this.durationRanges.find(r => r.label === durationRange) ?? null;

    const criteria: CourseSearchCriteria = {
      technology: technology?.trim() ?? '',
      minDuration: selectedRange?.min ?? null,
      maxDuration: selectedRange?.max ?? null,
      level: level ?? null,
    };

    this.courseSearchService.searchCourses(criteria)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: result => {
          this.searchResults = result.courses;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: err => {
          this.errorMessage = 'An error occurred while searching. Please try again.';
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }
}
