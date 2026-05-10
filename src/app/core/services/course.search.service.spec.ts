// import { TestBed } from '@angular/core/testing';
// import { CourseSearchService } from './course-search.service';
// import { CourseDataService } from '../services/course-data.service';
// import { CourseSearchCriteria, CourseLevelEnum } from '../models/course.model';

// describe('CourseSearchService', () => {
//   let service: CourseSearchService;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       providers: [CourseSearchService, CourseDataService],
//     });
//     service = TestBed.inject(CourseSearchService);
//   });

//   it('should be created', () => {
//     expect(service).toBeTruthy();
//   });

//   // ── searchCourses by technology ──────────────────────────
//   describe('searchCourses() — technology filter', () => {
//     it('should return courses matching technology', (done :any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: 'Angular',
//         minDuration: null,
//         maxDuration: null,
//         level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.courses.length).toBeGreaterThan(0);
//         result.courses.forEach(c =>
//           expect(c.technology.toLowerCase()).toContain('angular')
//         );
//         done();
//       });
//     });

//     it('should be case-insensitive for technology', (done:any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: 'react',
//         minDuration: null, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.courses.length).toBeGreaterThan(0);
//         done();
//       });
//     });

//     it('should match by tag as well as technology', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: 'RxJS',
//         minDuration: null, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.courses.length).toBeGreaterThan(0);
//         done();
//       });
//     });

//     it('should return all courses when technology is empty string', (done: any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: '',
//         minDuration: null, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.total).toBeGreaterThan(0);
//         done();
//       });
//     });

//     it('should return zero courses for unknown technology', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: 'COBOL9999',
//         minDuration: null, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.total).toBe(0);
//         expect(result.courses).toEqual([]);
//         done();
//       });
//     });
//   });

//   // ── searchCourses by duration ────────────────────────────
//   describe('searchCourses() — duration filter', () => {
//     it('should return only courses within the duration range', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: '', minDuration: 5, maxDuration: 10, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         result.courses.forEach(c => {
//           expect(c.duration).toBeGreaterThanOrEqual(5);
//           expect(c.duration).toBeLessThanOrEqual(10);
//         });
//         done();
//       });
//     });

//     it('should apply only minDuration when maxDuration is null', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: '', minDuration: 20, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         result.courses.forEach(c => expect(c.duration).toBeGreaterThanOrEqual(20));
//         done();
//       });
//     });
//   });

//   // ── searchCourses by level ───────────────────────────────
//   describe('searchCourses() — level filter', () => {
//     it('should return only beginner courses when level is Beginner', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: '', minDuration: null, maxDuration: null,
//         level: CourseLevelEnum.BEGINNER,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.courses.length).toBeGreaterThan(0);
//         result.courses.forEach(c => expect(c.level).toBe(CourseLevelEnum.BEGINNER));
//         done();
//       });
//     });
//   });

//   // ── result metadata ──────────────────────────────────────
//   describe('searchCourses() — result metadata', () => {
//     it('should set total equal to courses.length', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: 'Angular', minDuration: null, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.total).toBe(result.courses.length);
//         done();
//       });
//     });

//     it('should echo back the technology in the result', (done : any) => {
//       const criteria: CourseSearchCriteria = {
//         technology: 'React', minDuration: null, maxDuration: null, level: null,
//       };
//       service.searchCourses(criteria).subscribe(result => {
//         expect(result.technology).toBe('React');
//         done();
//       });
//     });
//   });

//   // ── updateSearchCriteria / resetSearch ───────────────────
//   describe('updateSearchCriteria() and resetSearch()', () => {
//     it('should update criteria correctly', () => {
//       service.updateSearchCriteria({ technology: 'Vue' });
//       expect(service.getCurrentCriteria().technology).toBe('Vue');
//     });

//     it('should reset all criteria to defaults', () => {
//       service.updateSearchCriteria({ technology: 'Vue', minDuration: 5 });
//       service.resetSearch();
//       const criteria = service.getCurrentCriteria();
//       expect(criteria.technology).toBe('');
//       expect(criteria.minDuration).toBeNull();
//       expect(criteria.maxDuration).toBeNull();
//       expect(criteria.level).toBeNull();
//     });
//   });
// });
