import { Injectable } from '@angular/core';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';
import { map, switchMap, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Course, CourseSearchCriteria, CourseSearchResult } from '../models/course.model';
import { CourseDataService } from './course-data.service';

/**
 * CourseSearchService — Single Responsibility: search & filter logic only.
 * Open/Closed: extend search criteria without modifying core search method.
 */
@Injectable({ providedIn: 'root' })
export class CourseSearchService {
  private readonly searchCriteria$ = new BehaviorSubject<CourseSearchCriteria>({
    technology: '',
    minDuration: null,
    maxDuration: null,
    level: null,
  });

  constructor(private readonly courseDataService: CourseDataService) {}

  updateSearchCriteria(criteria: Partial<CourseSearchCriteria>): void {
    this.searchCriteria$.next({
      ...this.searchCriteria$.value,
      ...criteria,
    });
  }

  resetSearch(): void {
    this.searchCriteria$.next({ technology: '', minDuration: null, maxDuration: null, level: null });
  }

  getCurrentCriteria(): CourseSearchCriteria {
    return this.searchCriteria$.value;
  }

  searchCourses(criteria: CourseSearchCriteria): Observable<CourseSearchResult> {
    return this.courseDataService.getAllCourses().pipe(
      map(courses => this.applyFilters(courses, criteria)),
      map(courses => ({
        courses,
        total: courses.length,
        technology: criteria.technology,
      }))
    );
  }

  private applyFilters(courses: Course[], criteria: CourseSearchCriteria): Course[] {
    return courses.filter(course => {
      const matchesTechnology = this.matchesTechnology(course, criteria.technology);
      const matchesDuration = this.matchesDuration(course, criteria.minDuration, criteria.maxDuration);
      const matchesLevel = this.matchesLevel(course, criteria.level);
      return matchesTechnology && matchesDuration && matchesLevel;
    });
  }

  private matchesTechnology(course: Course, technology: string): boolean {
    if (!technology || technology.trim() === '') return true;
    return course.technology.toLowerCase().includes(technology.toLowerCase()) ||
           course.name.toLowerCase().includes(technology.toLowerCase()) ||
           course.tags.some(tag => tag.toLowerCase().includes(technology.toLowerCase()));
  }

  private matchesDuration(course: Course, min: number | null, max: number | null): boolean {
    if (min === null && max === null) return true;
    if (min !== null && course.duration < min) return false;
    if (max !== null && course.duration > max) return false;
    return true;
  }

  private matchesLevel(course: Course, level: string | null | undefined): boolean {
    if (!level) return true;
    return course.level === level;
  }
}
