import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import AdmissionModal from "./components/AdmissionModal";
import DashboardLayout from "./components/DashboardLayout";

// Frontend Page Components
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Gallery from "./pages/Gallery";
import LocateUs from "./pages/LocateUs";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminApplications from "./pages/AdminApplications";
import AdminInquiries from "./pages/AdminInquiries";
import AdminCourses from "./pages/AdminCourses";
import AdminGallery from "./pages/AdminGallery";
import AdminBranches from "./pages/AdminBranches";
import AdminSettings from "./pages/AdminSettings";
import AdminAIPromos from "./pages/AdminAIPromos";

import { WebsiteSettings, Branch, Course, Inquiry, Application, GalleryMedia, AdminNotification } from "./types";

export default function App() {
  const [tab, setTab] = useState<string>("home");
  
  // Database States
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [gallery, setGallery] = useState<GalleryMedia[]>([]);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);

  // Auth States
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<string | null>(null);
  const [loadingDb, setLoadingDb] = useState<boolean>(true);

  // Fetch full DB state
  const loadDatabaseState = async () => {
    try {
      const response = await fetch("/api/db");
      if (response.ok) {
        const data = await response.json();
        setSettings(data.settings);
        setBranches(data.branches || []);
        setCourses(data.courses || []);
        setInquiries(data.inquiries || []);
        setApplications(data.applications || []);
        setGallery(data.gallery || []);
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error("Database retrieval error: ", err);
    } finally {
      setLoadingDb(false);
    }
  };

  // Verify stored session token on startup
  const verifySessionToken = async () => {
    const token = localStorage.getItem("balvatika_admin_token");
    const user = localStorage.getItem("balvatika_admin_username");
    
    if (token && user) {
      try {
        const response = await fetch("/api/auth/verify", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          setAdminToken(token);
          setAdminUser(user);
        } else {
          // Token expired click out
          localStorage.removeItem("balvatika_admin_token");
          localStorage.removeItem("balvatika_admin_username");
        }
      } catch (err) {
        console.error("Token verification failed: ", err);
      }
    }
  };

  useEffect(() => {
    const bootstrap = async () => {
      await verifySessionToken();
      await loadDatabaseState();
    };
    bootstrap();

    // Setup custom refresh window event
    const handleRefresh = () => loadDatabaseState();
    window.addEventListener("refresh-data", handleRefresh);
    
    return () => {
      window.removeEventListener("refresh-data", handleRefresh);
    };
  }, []);

  // Standard API operations for administrative mutations
  const handleAdminLoginSuccess = (token: string, username: string) => {
    localStorage.setItem("balvatika_admin_token", token);
    localStorage.setItem("balvatika_admin_username", username);
    setAdminToken(token);
    setAdminUser(username);
    setTab("admin-dashboard");
  };

  const handleAdminLogout = async () => {
    if (adminToken) {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${adminToken}`
          }
        });
      } catch (e) {
        console.error(e);
      }
    }
    localStorage.removeItem("balvatika_admin_token");
    localStorage.removeItem("balvatika_admin_username");
    setAdminToken(null);
    setAdminUser(null);
    setTab("home");
  };

  // Applications status update router
  const handleUpdateApplicantStatus = async (id: string, status: Application["status"]) => {
    try {
      const res = await fetch(`/api/applications/${id}/status`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
      } else {
        alert("Action failed. Try refreshing console.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteApplicant = async (id: string) => {
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${adminToken}` }
      });
      if (res.ok) {
        setApplications(prev => prev.filter(a => a.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Counseling inquiries deletions
  const handleDeleteInquiry = async (id: string) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${adminToken}` }
      });
      if (res.ok) {
        setInquiries(prev => prev.filter(i => i.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Website Settings save
  const handleUpdateSettings = async (updatedFields: Partial<WebsiteSettings>) => {
    try {
      const res = await fetch(`/api/settings`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken}`
        },
        body: JSON.stringify(updatedFields)
      });
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Branches details update
  const handleUpdateBranch = async (id: string, updatedFields: Partial<Branch>) => {
    try {
      const res = await fetch(`/api/branches/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken}`
        },
        body: JSON.stringify(updatedFields)
      });
      if (res.ok) {
        const data = await res.json();
        setBranches(prev => prev.map(b => b.id === id ? data : b));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Courses CRUD
  const handleAddCourse = async (newCourse: Omit<Course, "id">) => {
    try {
      const res = await fetch(`/api/courses`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken}`
        },
        body: JSON.stringify(newCourse)
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(prev => [data, ...prev]);
        alert("Specialised academic course successfully inserted.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateCourse = async (id: string, updatedFields: Partial<Course>) => {
    try {
      const res = await fetch(`/api/courses/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${adminToken}`
        },
        body: JSON.stringify(updatedFields)
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(prev => prev.map(c => c.id === id ? data : c));
        alert("Academy course credentials successfully saved.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    try {
      const res = await fetch(`/api/courses/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${adminToken}` }
      });
      if (res.ok) {
        setCourses(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Gallery CRUD
  const handleAddGalleryItem = (newItem: GalleryMedia) => {
    setGallery(prev => [newItem, ...prev]);
  };

  const handleDeleteGalleryItem = async (id: string) => {
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${adminToken}` }
      });
      if (res.ok) {
        setGallery(prev => prev.filter(g => g.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Notifications manager
  const handleMarkNotifRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${adminToken}` }
      });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (e) {
      console.error(e);
    }
  };

  const handleClearAllNotifs = async () => {
    try {
      await fetch(`/api/notifications/clear`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${adminToken}` }
      });
      setNotifications([]);
    } catch (e) {
      console.error(e);
    }
  };

  // Screen/Page router loader
  const renderPublicView = () => {
    if (!settings) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] bg-[#0B1528] text-slate-400">
          <div className="w-10 h-10 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
          <span className="text-xs font-mono font-bold mt-4 animate-pulse">BOOTSTRAPPING SECURED CHANNELS...</span>
        </div>
      );
    }

    switch (tab) {
      case "about":
        return <About settings={settings} branches={branches} />;
      case "courses":
        return <Courses courses={courses} />;
      case "gallery":
        return <Gallery gallery={gallery} />;
      case "locate":
        return <LocateUs branches={branches} />;
      case "admin-login":
        return <AdminLogin onLoginSuccess={handleAdminLoginSuccess} />;
      case "home":
      default:
        return (
          <Home 
            setTab={setTab} 
            settings={settings} 
            branches={branches} 
            courses={courses} 
            gallery={gallery} 
          />
        );
    }
  };

  const renderDashboardView = () => {
    switch (tab) {
      case "admin-applications":
        return (
          <AdminApplications 
            applications={applications} 
            onUpdateStatus={handleUpdateApplicantStatus} 
            onDelete={handleDeleteApplicant} 
          />
        );
      case "admin-inquiries":
        return (
          <AdminInquiries 
            inquiries={inquiries} 
            onDelete={handleDeleteInquiry} 
          />
        );
      case "admin-courses":
        return (
          <AdminCourses 
            courses={courses} 
            onAddCourse={handleAddCourse} 
            onUpdateCourse={handleUpdateCourse} 
            onDeleteCourse={handleDeleteCourse} 
          />
        );
      case "admin-gallery":
        return (
          <AdminGallery 
            gallery={gallery} 
            onUploadMedia={handleAddGalleryItem} 
            onDeleteMedia={handleDeleteGalleryItem} 
          />
        );
      case "admin-branches":
        return (
          <AdminBranches 
            branches={branches} 
            onUpdateBranch={handleUpdateBranch} 
          />
        );
      case "admin-settings":
        return (
          <AdminSettings 
            settings={settings!} 
            onUpdateSettings={handleUpdateSettings} 
          />
        );
      case "admin-ai":
        return <AdminAIPromos />;
      case "admin-dashboard":
      default:
        return (
          <AdminDashboard 
            branches={branches} 
            courses={courses} 
            inquiries={inquiries} 
            applications={applications} 
            gallery={gallery} 
            notifications={notifications}
            setTab={setTab} 
          />
        );
    }
  };

  const isDashboardTab = tab.startsWith("admin-") && tab !== "admin-login";

  if (loadingDb || !settings) {
    return (
      <div className="min-h-screen bg-[#070D19] flex flex-col items-center justify-center text-slate-400">
        <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
        <span className="text-xs font-mono font-bold uppercase tracking-widest mt-6 animate-pulse">Initializing बालVatika Database State...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1528] flex flex-col justify-between selection:bg-cyan-500 selection:text-black">
      {isDashboardTab && adminToken ? (
        /* BACK-OFFICE LAYOUT */
        <DashboardLayout
          currentTab={tab}
          setTab={setTab}
          adminUser={adminUser}
          logout={handleAdminLogout}
          notifications={notifications}
          onMarkRead={handleMarkNotifRead}
          onClearAllNotifs={handleClearAllNotifs}
        >
          {renderDashboardView()}
        </DashboardLayout>
      ) : (
        /* FRONT-OFFICE PUBLIC WEBSITE LAYOUT */
        <>
          <div>
            <Navbar currentTab={tab} setTab={setTab} settings={settings!} isAdmin={adminToken !== null} logout={handleAdminLogout} />
            {renderPublicView()}
          </div>
          <Footer setTab={setTab} settings={settings!} branches={branches} />
          
          {/* Real-time floating elements click-to-calls */}
          <FloatingButtons whatsappNumber={settings!.whatsappNumber} phoneNumber={settings!.contactNumber} />
          
          {/* Student Admissions application form modal */}
          <AdmissionModal courses={courses} branches={branches} />
        </>
      )}
    </div>
  );
}
