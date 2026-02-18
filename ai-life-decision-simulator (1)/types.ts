
export enum UserType {
  SCHOOL = 'School Student',
  COLLEGE = 'College Student'
}

export interface UserProfile {
  name: string;
  type: UserType;
  level: string;
  goal: string;
  skills: string;
}

export interface Resource {
  title: string;
  url: string;
}

export interface RoadmapStep {
  step: string;
  items: string[];
  resources: Resource[];
}

export interface ScheduleDay {
  day: string;
  tasks: string[];
}

export interface AIResponse {
  quote: string;
  roadmap: RoadmapStep[];
  schedule: ScheduleDay[];
}

export enum AppStep {
  LANDING,
  COLLECTION,
  LOADING,
  RESULT,
  ERROR
}
