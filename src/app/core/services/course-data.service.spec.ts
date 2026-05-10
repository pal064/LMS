// <reference types="jasmine" />
import { TestBed } from '@angular/core/testing';
import 'zone.js/testing';
import { CourseDataService } from './course-data.service';
//import { Course, CourseLevelEnum } from '../models/course.model';


describe('CourseDataService', () => {
  let service: CourseDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CourseDataService] });
    service = TestBed.inject(CourseDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // ── getAllCourses ────────────────────────────────────────
  describe('getAllCourses()', () => {
    it('should return an observable of all courses', (done: any) => {
      service.getAllCourses().subscribe(courses => {
        expect(courses).toBeDefined();
        expect(Array.isArray(courses)).toBeTrue();
        expect(courses.length).toBeGreaterThan(0);
        done();
      });
    });

    it('every course should have required fields', (done : any) => {
      service.getAllCourses().subscribe(courses => {
        courses.forEach(course => {
          expect(course.id).toBeDefined();
          expect(course.name).toBeTruthy();
          expect(course.technology).toBeTruthy();
          expect(course.duration).toBeGreaterThan(0);
          expect(course.description).toBeTruthy();
          expect(Array.isArray(course.tags)).toBeTrue();
        });
        done();
      });
    });
  });

//   // ── getCoursesByTechnology ────────────────────────────────
//   describe('getCoursesByTechnology()', () => {
//     it('should return only courses matching the given technology', (done) => {
//       service.getCoursesByTechnology('Angular').subscribe(courses => {
//         expect(courses.length).toBeGreaterThan(0);
//         courses.forEach(c => expect(c.technology.toLowerCase()).toBe('angular'));
//         done();
//       });
//     });

//     it('should be case-insensitive', (done) => {
//       service.getCoursesByTechnology('angular').subscribe(courses => {
//         expect(courses.length).toBeGreaterThan(0);
//         done();
//       });
//     });

//     it('should return empty array for unknown technology', (done) => {
//       service.getCoursesByTechnology('COBOL').subscribe(courses => {
//         expect(courses).toEqual([]);
//         done();
//       });
//     });
//   });

//   // ── getCourseById ─────────────────────────────────────────
//   describe('getCourseById()', () => {
//     it('should return the correct course by id', (done) => {
//       service.getCourseById(1).subscribe(course => {
//         expect(course).toBeDefined();
//         expect(course?.id).toBe(1);
//         done();
//       });
//     });

//     it('should return undefined for a non-existent id', (done) => {
//       service.getCourseById(99999).subscribe(course => {
//         expect(course).toBeUndefined();
//         done();
//       });
//     });
//   });

//   // ── addCourse ─────────────────────────────────────────────
//   describe('addCourse()', () => {
//     const newCourse: Omit<Course, 'id'> = {
//       name: 'Test Course',
//       technology: 'TestTech',
//       duration: 5,
//       description: 'A test course description',
//       instructor: 'Test Instructor',
//       level: CourseLevelEnum.BEGINNER,
//       rating: 4.0,
//       enrolledCount: 100,
//       tags: ['test'],
//     };

//     it('should add a new course and return it with an id', (done) => {
//       service.addCourse(newCourse).subscribe(added => {
//         expect(added).toBeDefined();
//         expect(added.id).toBeDefined();
//         expect(added.name).toBe('Test Course');
//         expect(added.technology).toBe('TestTech');
//         done();
//       });
//     });

//     it('should make the added course available in getAllCourses', (done) => {
//       service.addCourse(newCourse).subscribe(added => {
//         service.getAllCourses().subscribe(all => {
//           const found = all.find(c => c.id === added.id);
//           expect(found).toBeDefined();
//           done();
//         });
//       });
//     });
//   });

//   // ── deleteCourse ─────────────────────────────────────────
//   describe('deleteCourse()', () => {
//     it('should delete a course and return true', (done) => {
//       service.getAllCourses().subscribe(allBefore => {
//         const targetId = allBefore[0].id;
//         service.deleteCourse(targetId).subscribe(result => {
//           expect(result).toBeTrue();
//           service.getCourseById(targetId).subscribe(found => {
//             expect(found).toBeUndefined();
//             done();
//           });
//         });
//       });
//     });

//     it('should throw error for non-existent course id', (done) => {
//       service.deleteCourse(99999).subscribe({
//         next: () => fail('Expected error'),
//         error: (err) => {
//           expect(err).toBeDefined();
//           done();
//         },
//       });
//     });
//   });
});
