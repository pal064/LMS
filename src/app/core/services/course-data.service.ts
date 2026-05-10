import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Course, CourseSearchCriteria, CourseSearchResult, CourseLevelEnum } from '../models/course.model';

/**
 * CourseDataService — Single Responsibility: provides raw course data.
 * All mock data lives here; swap with HttpClient for real backend.
 */
@Injectable({ providedIn: 'root' })
export class CourseDataService {

  private readonly mockCourses: Course[] = [
    {
      id: 1, name: 'Angular Fundamentals', technology: 'Angular', duration: 8,
      description: 'Master Angular from scratch: components, directives, services, RxJS, routing and forms. Build production-ready SPAs.',
      instructor: 'Sarah Johnson', level: CourseLevelEnum.BEGINNER, rating: 4.8,
      enrolledCount: 12450, tags: ['TypeScript', 'RxJS', 'CLI'],
    },
    {
      id: 2, name: 'Advanced Angular Patterns', technology: 'Angular', duration: 14,
      description: 'Deep-dive into change detection, state management with NgRx, lazy loading, performance tuning, and enterprise architecture.',
      instructor: 'Mark Davis', level: CourseLevelEnum.ADVANCED, rating: 4.9,
      enrolledCount: 5800, tags: ['NgRx', 'Performance', 'Architecture'],
    },
    {
      id: 3, name: 'Angular Testing Mastery', technology: 'Angular', duration: 6,
      description: 'Unit testing with Jasmine & Karma, integration tests with TestBed, E2E with Cypress. Full TDD workflow.',
      instructor: 'Emily Chen', level: CourseLevelEnum.INTERMEDIATE, rating: 4.7,
      enrolledCount: 3200, tags: ['Jasmine', 'Karma', 'Cypress'],
    },
    {
      id: 4, name: 'React — The Complete Guide', technology: 'React', duration: 18,
      description: 'From JSX to Hooks, Context API, Redux Toolkit, Next.js and beyond. Build 5 full-stack projects.',
      instructor: 'Alex Turner', level: CourseLevelEnum.BEGINNER, rating: 4.9,
      enrolledCount: 28000, tags: ['Hooks', 'Redux', 'Next.js'],
    },
    {
      id: 5, name: 'React Performance Optimization', technology: 'React', duration: 4,
      description: 'Code splitting, memoization, virtualization, Suspense, Concurrent Mode. Make React apps lightning fast.',
      instructor: 'Lisa Park', level: CourseLevelEnum.ADVANCED, rating: 4.6,
      enrolledCount: 4100, tags: ['useMemo', 'Suspense', 'Profiler'],
    },
    {
      id: 6, name: 'Node.js Microservices', technology: 'Node.js', duration: 22,
      description: 'Design, build and deploy scalable microservices using Express, Fastify, gRPC, message queues and Docker.',
      instructor: 'James Wilson', level: CourseLevelEnum.INTERMEDIATE, rating: 4.7,
      enrolledCount: 9600, tags: ['Express', 'Docker', 'gRPC'],
    },
    {
      id: 7, name: 'Node.js REST API Basics', technology: 'Node.js', duration: 5,
      description: 'Build robust RESTful APIs with Node.js and Express. Authentication, validation, error handling and MongoDB integration.',
      instructor: 'Nina Patel', level: CourseLevelEnum.BEGINNER, rating: 4.5,
      enrolledCount: 15200, tags: ['Express', 'MongoDB', 'JWT'],
    },
    {
      id: 8, name: 'Spring Boot Essentials', technology: 'Spring Boot', duration: 12,
      description: 'Full Spring Boot walkthrough: REST controllers, JPA, Spring Security, testing and deployment to AWS.',
      instructor: 'Robert Kim', level: CourseLevelEnum.BEGINNER, rating: 4.8,
      enrolledCount: 18900, tags: ['JPA', 'Security', 'REST'],
    },
    {
      id: 9, name: 'Microservices with Spring Cloud', technology: 'Spring Boot', duration: 16,
      description: 'Build enterprise microservices with Spring Cloud, Eureka, Config Server, API Gateway and circuit breakers.',
      instructor: 'Grace Liu', level: CourseLevelEnum.ADVANCED, rating: 4.9,
      enrolledCount: 7300, tags: ['Spring Cloud', 'Eureka', 'Resilience4j'],
    },
    {
      id: 10, name: 'Python for Data Science', technology: 'Python', duration: 20,
      description: 'NumPy, Pandas, Matplotlib, Scikit-learn and Jupyter. Data wrangling, visualisation and machine learning fundamentals.',
      instructor: 'Aisha Mohammed', level: CourseLevelEnum.BEGINNER, rating: 4.7,
      enrolledCount: 32000, tags: ['NumPy', 'Pandas', 'Scikit-learn'],
    },
    {
      id: 11, name: 'AWS Solutions Architect', technology: 'AWS', duration: 30,
      description: 'Comprehensive preparation for the AWS SAA-C03 exam. EC2, S3, RDS, Lambda, VPC, IAM and 50+ services.',
      instructor: 'Tom Bradley', level: CourseLevelEnum.INTERMEDIATE, rating: 4.8,
      enrolledCount: 22000, tags: ['EC2', 'S3', 'Lambda'],
    },
    {
      id: 12, name: 'Docker & Kubernetes', technology: 'Docker', duration: 15,
      description: 'Containerise applications with Docker, orchestrate with Kubernetes, Helm charts, and CI/CD pipelines.',
      instructor: 'Sandra Lee', level: CourseLevelEnum.INTERMEDIATE, rating: 4.9,
      enrolledCount: 14500, tags: ['Containers', 'Helm', 'CI/CD'],
    },
    {
      id: 13, name: 'TypeScript Deep Dive', technology: 'TypeScript', duration: 7,
      description: 'Generic types, decorators, utility types, mapped types, conditional types and real-world design patterns.',
      instructor: 'David Müller', level: CourseLevelEnum.INTERMEDIATE, rating: 4.7,
      enrolledCount: 8900, tags: ['Generics', 'Decorators', 'Utility Types'],
    },
    {
      id: 14, name: 'Vue 3 Composition API', technology: 'Vue', duration: 9,
      description: 'Rebuild a real app using Vue 3 Composition API, Pinia state management, Vue Router and Vite tooling.',
      instructor: 'Marie Dupont', level: CourseLevelEnum.INTERMEDIATE, rating: 4.6,
      enrolledCount: 6700, tags: ['Composition API', 'Pinia', 'Vite'],
    },
    {
      id: 15, name: 'GraphQL API Design', technology: 'GraphQL', duration: 11,
      description: 'Schema-first GraphQL: queries, mutations, subscriptions, DataLoader, Apollo Server and client integration.',
      instructor: 'Carlos Rivera', level: CourseLevelEnum.INTERMEDIATE, rating: 4.8,
      enrolledCount: 5500, tags: ['Apollo', 'DataLoader', 'Subscriptions'],
    },
  ];

  getAllCourses(): Observable<Course[]> {
    return of([...this.mockCourses]).pipe(delay(300));
  }

  // getCoursesByTechnology(technology: string): Observable<Course[]> {
  //   const results = this.mockCourses.filter(
  //     c => c.technology.toLowerCase() === technology.toLowerCase()
  //   );
  //   return of(results).pipe(delay(300));
  // }

  // getCourseById(id: number): Observable<Course | undefined> {
  //   const course = this.mockCourses.find(c => c.id === id);
  //   return of(course).pipe(delay(200));
  // }

  // addCourse(course: Omit<Course, 'id'>): Observable<Course> {
  //   const newCourse: Course = { ...course, id: Date.now() };
  //   this.mockCourses.push(newCourse);
  //   return of(newCourse).pipe(delay(300));
  // }

  // deleteCourse(id: number): Observable<boolean> {
  //   const idx = this.mockCourses.findIndex(c => c.id === id);
  //   if (idx === -1) return throwError(() => new Error('Course not found'));
  //   this.mockCourses.splice(idx, 1);
  //   return of(true).pipe(delay(300));
  // }
}
