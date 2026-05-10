export interface Course {
  id: number;
  name: string;
  technology: string;
  duration: number; // in hours
  description: string;
  instructor: string;
  level: CourseLevelEnum;
  rating: number;
  enrolledCount: number;
  thumbnailUrl?: string;
  tags: string[];
}

export enum CourseLevelEnum {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

export interface CourseSearchCriteria {
  technology: string;
  minDuration: number | null;
  maxDuration: number | null;
  level?: CourseLevelEnum | null;
}

export interface CourseSearchResult {
  courses: Course[];
  total: number;
  technology: string;
}

export const DURATION_RANGES = [
  { label: 'Under 2 hours', min: 0, max: 2 },
  { label: '2–5 hours', min: 2, max: 5 },
  { label: '5–10 hours', min: 5, max: 10 },
  { label: '10–20 hours', min: 10, max: 20 },
  { label: '20+ hours', min: 20, max: 999 },
];

export const TECHNOLOGIES = [
  'Angular', 'React', 'Vue', 'Node.js', 'Spring Boot',
  'Python', 'Java', 'Docker', 'Kubernetes', 'AWS',
  'TypeScript', 'MongoDB', 'PostgreSQL', 'GraphQL', 'DevOps',
];
