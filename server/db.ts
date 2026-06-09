import fs from "fs";
import path from "path";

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

export interface DbSchema {
  settings: WebsiteSettings;
  branches: Branch[];
  courses: Course[];
  inquiries: Inquiry[];
  applications: Application[];
  gallery: GalleryMedia[];
  notifications: AdminNotification[];
  aiAds: AIAdHistory[];
  aiImages: AIImageHistory[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// Standard defaults that match "बालVatika" and the user guidelines
const defaultSettings: WebsiteSettings = {
  name: "बालVatika",
  tagline: "Nurturing Young Minds For A Better Future",
  logo: "", // Standard fallback text logo will render beautiful SVG
  contactNumber: "9098888246",
  whatsappNumber: "9098888246",
  instagramLink: "education_hub_korba_bsp_janjgi",
  footerText: "© 2026 बालVatika. All Rights Reserved. Nurturing Young Minds For A Better Future.",
  aboutOverview: "बालVatika is a premier educational institution dedicated to providing high-quality coaching, guidance, and primary/secondary learning foundations to pupils. Our campuses in Bilaspur and Janjgir cater to comprehensive student development with state-of-the-art facilities and experienced educators.",
  mission: "To cultivate excellence, stimulate intellectual curiosity, and empower students to become socially responsible global citizens.",
  vision: "To be an innovative leader in early childhood and school education, setting the highest standards for holistic training.",
  achievements: "Over 5,000 students trained, 98% board success rate, state-of-the-art classrooms, and recognized as the premier learning center in Chhattisgarh.",
};

const defaultBranches: Branch[] = [
  {
    id: "branch-bilaspur",
    name: "Vasudev Complex (Bilaspur)",
    address: "Vasudev Complex, Sarkanda, Bilaspur, Chhattisgarh",
    phone: "9098888246",
    email: "info.bsp@balvatika.edu",
    mapIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3697.1232824982637!2d82.16010041170366!3d22.08311317926107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f131!3m3!1m2!1s0x3a280b12fc2217e1%3A0xe54e2fe7e77bd8db!2sSarkanda%2C%20Bilaspur%2C%20Chhattisgarh%20495006!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    directionsUrl: "https://maps.google.com/?q=Vasudev+Complex+Sarkanda+Bilaspur+Chhattisgarh"
  },
  {
    id: "branch-janjgir",
    name: "DD Plaza (Janjgir)",
    address: "DD Plaza, Janjgir, Chhattisgarh",
    phone: "9098888246",
    email: "info.jjr@balvatika.edu",
    mapIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14781.082729931885!2d82.56942099999999!3d22.010531500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f131!3m3!1m2!1s0x3a27ea80f6bc0639%3A0x6aeee6d20352ef2e!2sJanjgir%2C%20Chhattisgarh%20495668!5e0!3m2!1sen!2sin!4v1700000000001!5m2!1sen!2sin",
    directionsUrl: "https://maps.google.com/?q=DD+Plaza+Janjgir+Chhattisgarh"
  }
];

const defaultCourses: Course[] = [
  {
    id: "course-1",
    title: "Class 10th Board Specialist",
    description: "In-depth preparation for CBSE/State Board exams in Science, Mathematics, English, and Social Studies with mock tests.",
    category: "Boards Prep",
    image: "/assets/classroom_1.jpg",
    duration: "1 Year",
    syllabus: "Chapter-wise lectures, practice papers, revision sprints, previous year solved questions",
    level: "Grade 10"
  },
  {
    id: "course-2",
    title: "IIT-JEE & NEET Foundation",
    description: "Rigorous concept coaching for Physics, Chemistry, Biology, and Math designed to give high school pupils a major competitive edge.",
    category: "Competitive Prep",
    image: "/assets/classroom_2.jpg",
    duration: "2 Years",
    syllabus: "Advanced conceptual blueprints, weekly assessment modules, national level simulated rankings",
    level: "Grades 11 & 12"
  },
  {
    id: "course-3",
    title: "Primary Brain Accelerator",
    description: "Creative cognitive and linguistic enrichment curriculum designed for primary school minds to build stellar mathematical and logic skills.",
    category: "Foundational Enrichment",
    image: "/assets/building_front.jpg",
    duration: "6 Months",
    syllabus: "Interactive logic puzzles, standard reading circles, analytical reasoning games",
    level: "Grades 1 to 5"
  }
];

// Pre-seeded Gallery to avoid empty screens, using beautiful default educational illustrations from Unsplash or direct placeholders
const defaultGallery: GalleryMedia[] = [
  {
    id: "media-1",
    fileName: "classroom_1.jpg",
    fileUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
    uploadDate: "2026-06-01T12:00:00Z",
    category: "Infrastructure",
    mediaType: "image"
  },
  {
    id: "media-2",
    fileName: "classroom_2.jpg",
    fileUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800",
    uploadDate: "2026-06-02T12:00:00Z",
    category: "Classroom",
    mediaType: "image"
  },
  {
    id: "media-3",
    fileName: "building_front.jpg",
    fileUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    uploadDate: "2026-06-03T12:00:00Z",
    category: "Campus",
    mediaType: "image"
  },
  {
    id: "media-4",
    fileName: "event_1.jpg",
    fileUrl: "https://images.unsplash.com/photo-1491308314916-24dbad494ec2?auto=format&fit=crop&q=80&w=800",
    uploadDate: "2026-06-04T12:00:00Z",
    category: "Activities",
    mediaType: "image"
  }
];

export class Database {
  private data: DbSchema;

  constructor() {
    this.data = {
      settings: defaultSettings,
      branches: defaultBranches,
      courses: defaultCourses,
      inquiries: [],
      applications: [],
      gallery: defaultGallery,
      notifications: [],
      aiAds: [],
      aiImages: [],
    };
    this.init();
  }

  private init() {
    // Create data directory if it doesn't exist
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    // Load db.json if exists, else write defaults
    if (fs.existsSync(DB_FILE)) {
      try {
        const fileContent = fs.readFileSync(DB_FILE, "utf-8");
        const parsed = JSON.parse(fileContent);
        // Merge with schema defaults to safeguard against old format/null fields
        this.data = {
          settings: { ...defaultSettings, ...parsed.settings },
          branches: parsed.branches || defaultBranches,
          courses: parsed.courses || defaultCourses,
          inquiries: parsed.inquiries || [],
          applications: parsed.applications || [],
          gallery: parsed.gallery || defaultGallery,
          notifications: parsed.notifications || [],
          aiAds: parsed.aiAds || [],
          aiImages: parsed.aiImages || [],
        };
      } catch (err) {
        console.error("Error reading db file, regenerating default data.", err);
        this.save();
      }
    } else {
      this.save();
    }
  }

  private save() {
    try {
      const tempFile = `${DB_FILE}.tmp`;
      fs.writeFileSync(tempFile, JSON.stringify(this.data, null, 2), "utf-8");
      fs.renameSync(tempFile, DB_FILE);
    } catch (err) {
      console.error("FATAL ERROR: Could not save database!", err);
    }
  }

  // Settings
  getSettings(): WebsiteSettings {
    return this.data.settings;
  }

  updateSettings(newSettings: Partial<WebsiteSettings>): WebsiteSettings {
    this.data.settings = { ...this.data.settings, ...newSettings };
    this.save();
    return this.data.settings;
  }

  // Branches
  getBranches(): Branch[] {
    return this.data.branches;
  }

  addBranch(branch: Omit<Branch, "id">): Branch {
    const newBranch: Branch = {
      ...branch,
      id: `branch-${Date.now()}`
    };
    this.data.branches.push(newBranch);
    this.save();
    return newBranch;
  }

  updateBranch(id: string, updatedBranch: Partial<Branch>): Branch {
    const idx = this.data.branches.findIndex(b => b.id === id);
    if (idx === -1) throw new Error("Branch not found");
    this.data.branches[idx] = { ...this.data.branches[idx], ...updatedBranch };
    this.save();
    return this.data.branches[idx];
  }

  deleteBranch(id: string): void {
    this.data.branches = this.data.branches.filter(b => b.id !== id);
    this.save();
  }

  // Courses
  getCourses(): Course[] {
    return this.data.courses;
  }

  addCourse(course: Omit<Course, "id">): Course {
    const newCourse: Course = {
      ...course,
      id: `course-${Date.now()}`
    };
    this.data.courses.push(newCourse);
    this.save();
    return newCourse;
  }

  updateCourse(id: string, updatedCourse: Partial<Course>): Course {
    const idx = this.data.courses.findIndex(c => c.id === id);
    if (idx === -1) throw new Error("Course not found");
    this.data.courses[idx] = { ...this.data.courses[idx], ...updatedCourse };
    this.save();
    return this.data.courses[idx];
  }

  deleteCourse(id: string): void {
    this.data.courses = this.data.courses.filter(c => c.id !== id);
    this.save();
  }

  // Inquiries
  getInquiries(): Inquiry[] {
    return this.data.inquiries;
  }

  addInquiry(inquiry: Omit<Inquiry, "id" | "date">): Inquiry {
    const newInq: Inquiry = {
      ...inquiry,
      id: `inquiry-${Date.now()}`,
      date: new Date().toISOString()
    };
    this.data.inquiries.unshift(newInq);
    
    // Add real-time notification
    this.addNotification({
      message: `New Inquiry Received from ${newInq.name}: "${newInq.message.substring(0, 40)}${newInq.message.length > 40 ? '...' : ''}"`,
      type: "inquiry"
    });

    this.save();
    return newInq;
  }

  deleteInquiry(id: string): void {
    this.data.inquiries = this.data.inquiries.filter(i => i.id !== id);
    this.save();
  }

  // Applications
  getApplications(): Application[] {
    return this.data.applications;
  }

  addApplication(app: Omit<Application, "id" | "date" | "status">): Application {
    const newApp: Application = {
      ...app,
      id: `app-${Date.now()}`,
      status: "New",
      date: new Date().toISOString()
    };
    this.data.applications.unshift(newApp);

    // Add real-time notification
    this.addNotification({
      message: `New Student Application Received for ${newApp.studentName} (${newApp.studentClass})`,
      type: "application"
    });

    this.save();
    return newApp;
  }

  updateApplicationStatus(id: string, status: Application["status"]): Application {
    const idx = this.data.applications.findIndex(a => a.id === id);
    if (idx === -1) throw new Error("Application not found");
    this.data.applications[idx].status = status;
    this.save();
    return this.data.applications[idx];
  }

  deleteApplication(id: string): void {
    this.data.applications = this.data.applications.filter(a => a.id !== id);
    this.save();
  }

  // Gallery Management
  getGallery(): GalleryMedia[] {
    return this.data.gallery;
  }

  addGalleryMedia(media: Omit<GalleryMedia, "id" | "uploadDate">): GalleryMedia {
    const newMedia: GalleryMedia = {
      ...media,
      id: `media-${Date.now()}`,
      uploadDate: new Date().toISOString()
    };
    this.data.gallery.unshift(newMedia);
    this.save();
    return newMedia;
  }

  deleteGalleryMedia(id: string): void {
    this.data.gallery = this.data.gallery.filter(g => g.id !== id);
    this.save();
  }

  // Notifications
  getNotifications(): AdminNotification[] {
    return this.data.notifications;
  }

  addNotification(notification: Omit<AdminNotification, "id" | "date" | "read">): AdminNotification {
    const newNotif: AdminNotification = {
      ...notification,
      id: `notif-${Date.now()}`,
      read: false,
      date: new Date().toISOString()
    };
    this.data.notifications.unshift(newNotif);
    
    // Cap at most 50 notifications to prevent JSON bloating
    if (this.data.notifications.length > 50) {
      this.data.notifications = this.data.notifications.slice(0, 50);
    }
    
    this.save();
    return newNotif;
  }

  markNotificationRead(id: string): void {
    const idx = this.data.notifications.findIndex(n => n.id === id);
    if (idx !== -1) {
      this.data.notifications[idx].read = true;
      this.save();
    }
  }

  markAllNotificationsRead(): void {
    this.data.notifications.forEach(n => n.read = true);
    this.save();
  }

  clearAllNotifications(): void {
    this.data.notifications = [];
    this.save();
  }

  // AI Advertisement Generator
  getAIAds(): AIAdHistory[] {
    return this.data.aiAds;
  }

  addAIAd(ad: Omit<AIAdHistory, "id" | "date">): AIAdHistory {
    const newAd: AIAdHistory = {
      ...ad,
      id: `aiad-${Date.now()}`,
      date: new Date().toISOString()
    };
    this.data.aiAds.unshift(newAd);
    this.save();
    return newAd;
  }

  deleteAIAd(id: string): void {
    this.data.aiAds = this.data.aiAds.filter(a => a.id !== id);
    this.save();
  }

  // AI Image Generator History
  getAIImages(): AIImageHistory[] {
    return this.data.aiImages;
  }

  addAIImage(img: Omit<AIImageHistory, "id" | "date">): AIImageHistory {
    const newImg: AIImageHistory = {
      ...img,
      id: `aiimg-${Date.now()}`,
      date: new Date().toISOString()
    };
    this.data.aiImages.unshift(newImg);
    this.save();
    return newImg;
  }

  deleteAIImage(id: string): void {
    const img = this.data.aiImages.find(i => i.id === id);
    if (img && img.imageUrl.startsWith("/uploads/")) {
      // Clean up local file as well if stored locally
      const fileName = path.basename(img.imageUrl);
      const filePath = path.join(UPLOAD_DIR, fileName);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {
          console.error("Could not delete image file", filePath, e);
        }
      }
    }
    this.data.aiImages = this.data.aiImages.filter(i => i.id !== id);
    this.save();
  }
}

export const db = new Database();
