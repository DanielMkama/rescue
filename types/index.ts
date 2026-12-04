export type ProjectCategory =
  | "Software & Apps"
  | "Writing & Publishing"
  | "Art & Design"
  | "Woodworking & Making"
  | "Film & Video"
  | "Music & Audio"
  | "Home & Garden"
  | "Vehicles & Mechanical"
  | "Crafts & Textiles"
  | "Other";

export type ProjectStatus = "seeking-help" | "in-progress" | "finished" | "paused";

export type ContributionType =
  | "Skills & Knowledge"
  | "Time"
  | "Tools & Equipment"
  | "Materials & Supplies"
  | "Workspace"
  | "Connections & Introductions"
  | "Other";

export interface ProjectCreator {
  id: string;
  name: string;
  avatarUrl?: string;
  location?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location?: string;
  creator: ProjectCreator;
  missingResources: ContributionType[];
  imageUrl?: string;
  createdAt: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  category: ContributionType;
  availability: string;
  location?: string;
  offeredBy: ProjectCreator;
  createdAt: string;
}

export interface RescueDayEvent {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  neighborhood: string;
  capacity: number;
  registered: number;
}
