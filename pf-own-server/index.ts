import "dotenv/config";
import cors from "cors";
import express from "express";
import nodemailer from "nodemailer";
import { MongoClient, ObjectId } from "mongodb";

const app = express();
const port = process.env.PORT ?? 5000;
const mongoUri = process.env.MONGODB_URI;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "API is running" });
});

async function startServer() {
  if (!mongoUri) {
    throw new Error("Set MONGODB_URI in your .env file.");
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT ?? 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPassword) {
    throw new Error(
      "Set SMTP_HOST, SMTP_USER, and SMTP_PASS in your .env file.",
    );
  }

  const mailer = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPassword,
    },
  });

  const client = new MongoClient(mongoUri);
  await client.connect();

  const db = client.db(process.env.MONGODB_DB ?? "portfolio_db");
  const projects = db.collection("projects");
  const contacts = db.collection("contacts");

  app.get("/", (_req, res) => {
    res.send("portfolio API is running");
  });

  // GET /projects — return projects with MongoDB _id converted to string id.
  app.get("/projects", async (_req, res) => {
    try {
      const records = await projects.find().sort({ created_at: -1 }).toArray();
      const data = records.map(({ _id, ...project }) => ({
        ...project,
        id: _id.toString(),
      }));

      return res.json({ data });
    } catch (error) {
      console.error("Project fetch failed:", error);
      return res.status(500).json({ message: "Could not load projects." });
    }
  });

  // POST /api/contact
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email, and message are required.",
      });
    }

    try {
      const contact = {
        name,
        email: email.toLowerCase(),
        subject: subject || null,
        message,
        created_at: new Date(),
      };

      await mailer.sendMail({
        from: `Portfolio Contact <${smtpUser}>`,
        to: process.env.CONTACT_EMAIL ?? smtpUser,
        replyTo: email,
        subject: subject || `New portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
      });

      const result = await contacts.insertOne(contact);

      return res.status(201).json({
        message: "Message sent successfully.",
        id: result.insertedId.toString(),
      });
    } catch (error) {
      console.error("Contact submission failed:", error);
      return res.status(500).json({ message: "Could not send your message." });
    }
  });

  // POST /projects — matches the AddProjectForm request URL.
  // Protect project write routes with admin authentication before deployment.
  app.post("/projects", async (req, res) => {
    const {
      project_name,
      description,
      client_code_url,
      server_code_url,
      image_links,
    } = req.body;

    if (!project_name) {
      return res.status(400).json({ message: "Project name is required." });
    }

    try {
      const project = {
        project_name,
        description: description || null,
        client_code_url: client_code_url || null,
        server_code_url: server_code_url || null,
        image_links: image_links || [],
        created_at: new Date(),
      };

      const result = await projects.insertOne(project);
      return res.status(201).json({
        message: "Project created successfully.",
        id: result.insertedId.toString(),
      });
    } catch (error) {
      console.error("Project creation failed:", error);
      return res.status(500).json({ message: "Could not create the project." });
    }
  });

  // PUT /projects/:id — replace the editable project fields.
  app.put("/projects/:id", async (req, res) => {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid project ID." });
    }

    const {
      project_name,
      description,
      client_code_url,
      server_code_url,
      image_links,
    } = req.body;

    if (!project_name) {
      return res.status(400).json({ message: "Project name is required." });
    }

    try {
      const result = await projects.updateOne(
        { _id: new ObjectId(id) },
        {
          $set: {
            project_name,
            description: description || null,
            client_code_url: client_code_url || null,
            server_code_url: server_code_url || null,
            image_links: image_links || [],
            updated_at: new Date(),
          },
        },
      );

      if (result.matchedCount === 0) {
        return res.status(404).json({ message: "Project not found." });
      }

      return res.json({ message: "Project updated successfully." });
    } catch (error) {
      console.error("Project update failed:", error);
      return res.status(500).json({ message: "Could not update the project." });
    }
  });

  // DELETE /projects/:id
  app.delete("/projects/:id", async (req, res) => {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid project ID." });
    }

    try {
      const result = await projects.deleteOne({ _id: new ObjectId(id) });

      if (result.deletedCount === 0) {
        return res.status(404).json({ message: "Project not found." });
      }

      return res.json({ message: "Project deleted successfully." });
    } catch (error) {
      console.error("Project deletion failed:", error);
      return res.status(500).json({ message: "Could not delete the project." });
    }
  });

  app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Server failed to start:", error);
  process.exitCode = 1;
});
