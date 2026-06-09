import express from "express";
import path from "path";
import crypto from "crypto";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { db } from "./server/db.js";

const app = express();
const PORT = 3000;

// Set request limit to 50MB to support base64 video/image uploads easily
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Serve static public assets and uploads cleanly
app.use("/uploads", express.static(path.join(process.cwd(), "public", "uploads")));
app.use(express.static(path.join(process.cwd(), "public")));

// Initialize Gemini Client safely with lazy check
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI features might fail.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Simple Token-based Auth session store to avoid state loss
const ACTIVE_TOKENS = new Set<string>();

// Middlewares
function authenticateAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized access: Token missing" });
  }
  const token = authHeader.split(" ")[1];
  if (!ACTIVE_TOKENS.has(token)) {
    return res.status(403).json({ error: "Forbidden access: Session expired or invalid" });
  }
  next();
}

// ADMIN AUTH ROUTES
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  
  if (username === "eduhubcg40" && password === "EdUHubcg5138") {
    const token = crypto.randomBytes(32).toString("hex");
    ACTIVE_TOKENS.add(token);
    return res.json({ token, username, success: true });
  }
  
  return res.status(401).json({ error: "Invalid username or password" });
});

app.post("/api/auth/logout", (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    ACTIVE_TOKENS.delete(token);
  }
  return res.json({ success: true });
});

app.get("/api/auth/verify", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.json({ valid: false });
  }
  const token = authHeader.split(" ")[1];
  return res.json({ valid: ACTIVE_TOKENS.has(token) });
});

// DATABASE BULK SNAPSHOT ROUTE
app.get("/api/db", (req, res) => {
  res.json({
    settings: db.getSettings(),
    branches: db.getBranches(),
    courses: db.getCourses(),
    inquiries: db.getInquiries(),
    applications: db.getApplications(),
    gallery: db.getGallery(),
    notifications: db.getNotifications()
  });
});

// SETTINGS ROUTES
app.get("/api/settings", (req, res) => {
  res.json(db.getSettings());
});

app.put("/api/settings", authenticateAdmin, (req, res) => {
  const updated = db.updateSettings(req.body);
  res.json(updated);
});

// BRANCHES ROUTES
app.get("/api/branches", (req, res) => {
  res.json(db.getBranches());
});

app.post("/api/branches", authenticateAdmin, (req, res) => {
  const newBranch = db.addBranch(req.body);
  res.status(201).json(newBranch);
});

app.put("/api/branches/:id", authenticateAdmin, (req, res) => {
  const updated = db.updateBranch(req.params.id, req.body);
  res.json(updated);
});

app.delete("/api/branches/:id", authenticateAdmin, (req, res) => {
  db.deleteBranch(req.params.id);
  res.json({ success: true });
});

// COURSES ROUTES
app.get("/api/courses", (req, res) => {
  res.json(db.getCourses());
});

app.post("/api/courses", authenticateAdmin, (req, res) => {
  const newCourse = db.addCourse(req.body);
  res.status(201).json(newCourse);
});

app.put("/api/courses/:id", authenticateAdmin, (req, res) => {
  const updated = db.updateCourse(req.params.id, req.body);
  res.json(updated);
});

app.delete("/api/courses/:id", authenticateAdmin, (req, res) => {
  db.deleteCourse(req.params.id);
  res.json({ success: true });
});

// INQUIRIES ROUTES
app.get("/api/inquiries", (req, res) => {
  res.json(db.getInquiries());
});

app.post("/api/inquiries", (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: "Missing required fields: Name, Phone, Message" });
  }
  const inq = db.addInquiry({ name, email: email || "", phone, message });
  res.status(201).json(inq);
});

app.delete("/api/inquiries/:id", authenticateAdmin, (req, res) => {
  db.deleteInquiry(req.params.id);
  res.json({ success: true });
});

// APPLICATIONS ROUTES
app.get("/api/applications", (req, res) => {
  res.json(db.getApplications());
});

app.post("/api/applications", (req, res) => {
  const { studentName, parentName, mobileNumber, whatsappNumber, email, branch, course, address, studentClass, message } = req.body;
  
  if (!studentName || !parentName || !mobileNumber || !branch || !course || !studentClass) {
    return res.status(400).json({ error: "Missing highly essential application fields" });
  }
  
  const appData = db.addApplication({
    studentName,
    parentName,
    mobileNumber,
    whatsappNumber: whatsappNumber || mobileNumber,
    email: email || "",
    branch,
    course,
    address: address || "",
    studentClass,
    message: message || ""
  });
  
  res.status(201).json(appData);
});

app.put("/api/applications/:id/status", authenticateAdmin, (req, res) => {
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: "Status value is required" });
  }
  const updated = db.updateApplicationStatus(req.params.id, status);
  res.json(updated);
});

app.delete("/api/applications/:id", authenticateAdmin, (req, res) => {
  db.deleteApplication(req.params.id);
  res.json({ success: true });
});

// GALLERY ROUTES
app.get("/api/gallery", (req, res) => {
  res.json(db.getGallery());
});

// Custom secure base-64 multi-part parser with zero dependencies
app.post("/api/gallery/upload", authenticateAdmin, (req, res) => {
  const { fileName, base64Data, category, mediaType } = req.body;
  
  if (!fileName || !base64Data || !mediaType) {
    return res.status(400).json({ error: "Missing file name, base64 data, or media type" });
  }
  
  try {
    const extension = path.extname(fileName) || (mediaType === "video" ? ".mp4" : ".jpg");
    const safeFileName = `upload_${Date.now()}${extension}`;
    const targetPath = path.join(process.cwd(), "public", "uploads", safeFileName);
    
    // Write dynamic base64 representation to filesystem
    const buffer = Buffer.from(base64Data, "base64");
    fs.writeFileSync(targetPath, buffer);
    
    const fileUrl = `/uploads/${safeFileName}`;
    const newMedia = db.addGalleryMedia({
      fileName: safeFileName,
      fileUrl,
      category: category || "General",
      mediaType: mediaType === "video" ? "video" : "image"
    });
    
    res.status(201).json(newMedia);
  } catch (err: any) {
    console.error("Upload error", err);
    res.status(500).json({ error: "Failed to persist uploaded media. " + err.message });
  }
});

app.delete("/api/gallery/:id", authenticateAdmin, (req, res) => {
  const mediaId = req.params.id;
  const item = db.getGallery().find(g => g.id === mediaId);
  if (item && item.fileUrl.startsWith("/uploads/")) {
    const filename = path.basename(item.fileUrl);
    const targetPath = path.join(process.cwd(), "public", "uploads", filename);
    if (fs.existsSync(targetPath)) {
      try {
        fs.unlinkSync(targetPath);
      } catch (err) {
        console.error("Could not clean file on disk", targetPath, err);
      }
    }
  }
  db.deleteGalleryMedia(mediaId);
  res.json({ success: true });
});

// NOTIFICATIONS ROUTES
app.get("/api/notifications", (req, res) => {
  res.json(db.getNotifications());
});

app.post("/api/notifications/read-all", authenticateAdmin, (req, res) => {
  db.markAllNotificationsRead();
  res.json({ success: true });
});

app.post("/api/notifications/:id/read", authenticateAdmin, (req, res) => {
  db.markNotificationRead(req.params.id);
  res.json({ success: true });
});

app.delete("/api/notifications", authenticateAdmin, (req, res) => {
  db.clearAllNotifications();
  res.json({ success: true });
});

// AI ADVERTISEMENT GENERATOR ROUTE
app.get("/api/ai/ad/history", authenticateAdmin, (req, res) => {
  res.json(db.getAIAds());
});

app.post("/api/ai/ad", authenticateAdmin, async (req, res) => {
  const { prompt, platform, tone } = req.body;
  if (!prompt || !platform) {
    return res.status(400).json({ error: "Missing required prompt or platform" });
  }
  
  try {
    const ai = getGeminiClient();
    const systemInstruction = "You are a professional educational copywriter specializing in Indian coaching hubs and preschool advertisements. You write highly engaging, friendly, persuasive copy in English interspersed with touch of Hindi words using emojis.";
    
    const geminiPrompt = `
      Create a premium high-converting creative advertisement copy for an educational institution named "बालVatika" (Tagline: "Nurturing Young Minds For A Better Future").
      
      Details to integrate:
      - Campaign goal: ${prompt}
      - Target Platform: ${platform} (e.g., WhatsApp, Instagram Ad, Facebook Post, Google Ad Headline)
      - Preferred Tone: ${tone || "Professional & Trustworthy"}
      - Contact Number & WhatsApp: 9098888246
      - Locations/Branches to mention:
        1. Vasudev Complex, Sarkanda, Bilaspur, Chhattisgarh
        2. DD Plaza, Janjgir, Chhattisgarh
      - Include clear Headings, Hook lines, key Benefits (highly experienced faculty, board experts, IIT/NEET foundation, state-of-the-art visual aids), and Call-To-Action (Apply Now via the portal or Direct WhatsApp chat at 9098888246).
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiPrompt,
      config: {
        systemInstruction,
        temperature: 0.85,
      }
    });
    
    const resultText = response.text || "Could not generate content from AI.";
    const adLog = db.addAIAd({
      prompt,
      platform,
      resultText
    });
    
    res.json(adLog);
  } catch (err: any) {
    console.error("AI Generation failed", err);
    res.status(500).json({ error: "AI Generation failed. Check key config or try again. Error: " + err.message });
  }
});

app.delete("/api/ai/ad/:id", authenticateAdmin, (req, res) => {
  db.deleteAIAd(req.params.id);
  res.json({ success: true });
});

// AI PROMOTIONAL IMAGE GENERATOR ROUTE (Using Open Source FLUX/SDXL via Pollinations.ai)
app.get("/api/ai/image/history", authenticateAdmin, (req, res) => {
  res.json(db.getAIImages());
});

app.post("/api/ai/image", authenticateAdmin, async (req, res) => {
  const { prompt, autoInjectToGallery, category } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required to generate a promotional image" });
  }
  
  try {
    // Generate an improved stable prompt using Gemini for maximum visual detail
    let optimizedPrompt = prompt;
    try {
      const ai = getGeminiClient();
      const promptOptimizer = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Create a clean, hyper-detailed generative image prompt for Stable Diffusion / FLUX representing educational success or coaching hub features. Short details: ${prompt}. Write ONLY the optimized image prompt, no preamble, high resolution, soft modern highlights.`,
      });
      if (promptOptimizer.text) {
        optimizedPrompt = promptOptimizer.text.trim();
      }
    } catch (e) {
      console.warn("Could not optimize prompt with Gemini. Using raw prompt.", e);
    }

    // Call Pollinations AI (FLUX / SDXL Wrapper)
    const seed = Math.floor(Math.random() * 1000000);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(optimizedPrompt)}?width=1024&height=1024&nologo=true&seed=${seed}&model=flux`;
    
    const imgResponse = await fetch(imageUrl);
    if (!imgResponse.ok) {
      throw new Error(`Failed to download generated open-source image from model container: ${imgResponse.statusText}`);
    }
    
    const arrayBuffer = await imgResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Save image to physical public uploads to persist it permanently
    const safeFileName = `ai_promo_${Date.now()}.png`;
    const targetPath = path.join(process.cwd(), "public", "uploads", safeFileName);
    fs.writeFileSync(targetPath, buffer);
    
    const finalLocalUrl = `/uploads/${safeFileName}`;
    
    // Add to AI History
    const imgHistory = db.addAIImage({
      prompt,
      imageUrl: finalLocalUrl
    });
    
    // Automatically inject to the Gallery if requested by the user
    if (autoInjectToGallery) {
      db.addGalleryMedia({
        fileName: safeFileName,
        fileUrl: finalLocalUrl,
        category: category || "AI Promos",
        mediaType: "image"
      });
    }
    
    res.json({
      success: true,
      image: imgHistory,
      autoInjected: !!autoInjectToGallery
    });
  } catch (err: any) {
    console.error("Image generation failed", err);
    res.status(500).json({ error: "Image generation failed. Error: " + err.message });
  }
});

app.delete("/api/ai/image/:id", authenticateAdmin, (req, res) => {
  db.deleteAIImage(req.params.id);
  res.json({ success: true });
});

// START EXPRESS + VITE SERVER
async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA recovery
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`बालVatika Server booted successfully on http://0.0.0.0:${PORT}`);
  });
}

startServer();
