export interface WebsiteSettings {
  name: string;
  tagline: string;
  logo: string;
  contactNumber: string;
  whatsappNumber: string;
  instagramLink: string;
  footerText: string;
  aboutOverview: string;
  mission: string;
  vision: string;
  achievements: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  mapIframeUrl: string;
  directionsUrl: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  duration: string;
  syllabus: string;
  level: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
}

export interface Application {
  id: string;
  studentName: string;
  parentName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  branch: string;
  course: string;
  address: string;
  studentClass: string;
  message: string;
  status: "New" | "Contacted" | "Pending" | "Admitted" | "Rejected";
  date: string;
}

export interface GalleryMedia {
  id: string;
  fileName: string;
  fileUrl: string;
  uploadDate: string;
  category: string;
  mediaType: "image" | "video";
}

export interface AdminNotification {
  id: string;
  message: string;
  type: "inquiry" | "application" | "system";
  read: boolean;
  date: string;
}

export interface AIAdHistory {
  id: string;
  prompt: string;
  resultText: string;
  platform: string;
  date: string;
}

export interface AIImageHistory {
  id: string;
  prompt: string;
  imageUrl: string;
  date: string;
}
