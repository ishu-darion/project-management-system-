import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase URL or Anon Key in environment variables.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function main() {
  console.log("Seeding started...");
  const nowStr = new Date().toISOString();

  // 1. Insert Users
  const users = [
    {
      id: "user_1",
      name: "Pavan Darion",
      email: "pavan@darion.com",
      initials: "PD",
      avatar_url: null,
      is_active: true,
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "user_2",
      name: "Alex Rivera",
      email: "alex@darion.com",
      initials: "AR",
      avatar_url: null,
      is_active: true,
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "user_3",
      name: "Jane Cooper",
      email: "jane@darion.com",
      initials: "JC",
      avatar_url: null,
      is_active: true,
      created_at: nowStr,
      updated_at: nowStr
    }
  ];

  console.log("Inserting users...");
  const { error: userError } = await supabase.from("users").insert(users);
  if (userError) {
    console.error("Error inserting users:", userError);
    process.exit(1);
  }

  // 2. Insert Workspace
  const workspace = {
    id: "workspace_1",
    name: "Darion Devs",
    slug: "darion-devs",
    owner_id: "user_1",
    created_at: nowStr,
    updated_at: nowStr
  };

  console.log("Inserting workspace...");
  const { error: wsError } = await supabase.from("workspaces").insert(workspace);
  if (wsError) {
    console.error("Error inserting workspace:", wsError);
    process.exit(1);
  }

  // 3. Insert Workspace Members
  const workspaceMembers = [
    {
      id: "wm_1",
      user_id: "user_1",
      workspace_id: "workspace_1",
      role: "SUPER_ADMIN",
      joined_at: nowStr
    },
    {
      id: "wm_2",
      user_id: "user_2",
      workspace_id: "workspace_1",
      role: "MEMBER",
      joined_at: nowStr
    },
    {
      id: "wm_3",
      user_id: "user_3",
      workspace_id: "workspace_1",
      role: "MEMBER",
      joined_at: nowStr
    }
  ];

  console.log("Inserting workspace members...");
  const { error: wmMembError } = await supabase.from("workspace_members").insert(workspaceMembers);
  if (wmMembError) {
    console.error("Error inserting workspace members:", wmMembError);
    process.exit(1);
  }

  // 4. Insert Projects
  const projects = [
    {
      id: "hrms",
      name: "Enterprise HRMS Portal",
      description: "Redesigning the core human resource management panel with modern user flows.",
      status: "ACTIVE",
      progress: 68,
      color: "from-indigo-500 to-indigo-600",
      due_date: "2026-08-24T00:00:00Z",
      workspace_id: "workspace_1",
      creator_id: "user_1",
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "customer",
      name: "Customer Portal Redesign",
      description: "Upgrading the client facing dashboard interface and notification system.",
      status: "ACTIVE",
      progress: 42,
      color: "from-cyan-400 to-cyan-500",
      due_date: "2026-09-10T00:00:00Z",
      workspace_id: "workspace_1",
      creator_id: "user_1",
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "analytics",
      name: "AI Analytics Dashboard",
      description: "Building machine learning analytical modules and charting library tools.",
      status: "COMPLETED",
      progress: 100,
      color: "from-emerald-400 to-emerald-500",
      due_date: "2026-07-05T00:00:00Z",
      workspace_id: "workspace_1",
      creator_id: "user_1",
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "mobile-app",
      name: "Darion Mobile App Client",
      description: "Constructing React Native mobile counterparts for iOS and Android.",
      status: "ACTIVE",
      progress: 15,
      color: "from-purple-500 to-purple-600",
      due_date: "2026-11-30T00:00:00Z",
      workspace_id: "workspace_1",
      creator_id: "user_1",
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "auth-service",
      name: "Unified SSO System",
      description: "Consolidating security infrastructure with OAuth2 authentication policies.",
      status: "ON_HOLD",
      progress: 50,
      color: "from-yellow-500 to-yellow-600",
      due_date: "2026-12-15T00:00:00Z",
      workspace_id: "workspace_1",
      creator_id: "user_1",
      created_at: nowStr,
      updated_at: nowStr
    }
  ];

  console.log("Inserting projects...");
  const { error: projError } = await supabase.from("projects").insert(projects);
  if (projError) {
    console.error("Error inserting projects:", projError);
    process.exit(1);
  }

  // 5. Insert Project Members
  const projectMembers = [
    // HRMS has 4 members
    { id: "pm_1", project_id: "hrms", user_id: "user_1", role: "ADMIN", joined_at: nowStr },
    { id: "pm_2", project_id: "hrms", user_id: "user_2", role: "MEMBER", joined_at: nowStr },
    { id: "pm_3", project_id: "hrms", user_id: "user_3", role: "MEMBER", joined_at: nowStr },
    // Customer Portal has 3 members
    { id: "pm_4", project_id: "customer", user_id: "user_1", role: "ADMIN", joined_at: nowStr },
    { id: "pm_5", project_id: "customer", user_id: "user_3", role: "MEMBER", joined_at: nowStr },
    // Analytics has 5 members
    { id: "pm_6", project_id: "analytics", user_id: "user_1", role: "ADMIN", joined_at: nowStr },
    { id: "pm_7", project_id: "analytics", user_id: "user_2", role: "MEMBER", joined_at: nowStr },
    { id: "pm_8", project_id: "analytics", user_id: "user_3", role: "MEMBER", joined_at: nowStr },
    // Mobile App has 6 members
    { id: "pm_9", project_id: "mobile-app", user_id: "user_1", role: "ADMIN", joined_at: nowStr },
    { id: "pm_10", project_id: "mobile-app", user_id: "user_2", role: "MEMBER", joined_at: nowStr },
    // Auth Service has 2 members
    { id: "pm_11", project_id: "auth-service", user_id: "user_1", role: "ADMIN", joined_at: nowStr }
  ];

  console.log("Inserting project members...");
  const { error: pmError } = await supabase.from("project_members").insert(projectMembers);
  if (pmError) {
    console.error("Error inserting project members:", pmError);
    process.exit(1);
  }

  // 6. Insert Tasks
  const tasks = [
    {
      id: "task_1",
      title: "Design Dashboard UI mockup",
      description: "Work on primary analytics panel wireframes and glassmorphic aesthetic details.",
      project_id: "hrms",
      assignee_id: "user_2", // Alex Rivera
      priority: "HIGH",
      status: "TODO",
      due_date: "2026-08-20T00:00:00Z",
      creator_id: "user_1",
      position: 1,
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "task_2",
      title: "Create login API endpoints",
      description: "Set up login routes, validation rules, cookie setting, and tests.",
      project_id: "hrms",
      assignee_id: "user_1", // Pavan
      priority: "MEDIUM",
      status: "IN_PROGRESS",
      due_date: "2026-08-15T00:00:00Z",
      creator_id: "user_1",
      position: 1,
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "task_3",
      title: "Review Pull Requests #12 & #13",
      description: "Validate client billing and dashboard loading state optimizations.",
      project_id: "customer",
      assignee_id: "user_3", // Jane Cooper
      priority: "LOW",
      status: "REVIEW",
      due_date: "2026-08-12T00:00:00Z",
      creator_id: "user_1",
      position: 1,
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "task_4",
      title: "Setup SSO Authentication policies",
      description: "Draft SAML, OAuth2, and OpenID Connect configurations.",
      project_id: "auth-service",
      assignee_id: "user_1", // Pavan
      priority: "HIGH",
      status: "TODO",
      due_date: "2026-12-10T00:00:00Z",
      creator_id: "user_1",
      position: 2,
      created_at: nowStr,
      updated_at: nowStr
    },
    {
      id: "task_5",
      title: "Database schema migration scripts",
      description: "Generate Prisma migration script for Supabase PostgreSQL database.",
      project_id: "analytics",
      assignee_id: "user_1", // Pavan
      priority: "HIGH",
      status: "DONE",
      due_date: "2026-07-02T00:00:00Z",
      creator_id: "user_1",
      position: 1,
      created_at: nowStr,
      updated_at: nowStr
    }
  ];

  console.log("Inserting tasks...");
  const { error: taskError } = await supabase.from("tasks").insert(tasks);
  if (taskError) {
    console.error("Error inserting tasks:", taskError);
    process.exit(1);
  }

  console.log("Seeding completed successfully!");
}

main().catch((err) => {
  console.error("Fatal seeding error:", err);
  process.exit(1);
});
