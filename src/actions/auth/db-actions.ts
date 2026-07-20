"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

interface DbUserParams {
  authId: string;
  email: string;
  name: string;
}

export async function createDbUserAfterSignup(data: DbUserParams) {
  const { authId, email, name } = data;

  try {
    // 1. Create User in PostgreSQL
    const initials = name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);

    // Check if user already exists in DB
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          authId,
          name,
          email,
          initials,
          isActive: true,
        },
      });
    } else {
      // Update existing seed user's authId
      user = await prisma.user.update({
        where: { id: user.id },
        data: { authId },
      });
    }

    // Check if user already owns a workspace
    const existingWorkspace = await prisma.workspace.findFirst({
      where: { ownerId: user.id },
    });

    let workspaceId = "";

    if (!existingWorkspace) {
      // 2. Create default Workspace
      const cleanSlugName = name.toLowerCase().replace(/[^a-z0-9]/g, "-");
      const slug = `${cleanSlugName || "workspace"}-${Math.random().toString(36).substring(2, 6)}`;
      const workspace = await prisma.workspace.create({
        data: {
          name: `${name}'s Workspace`,
          slug,
          ownerId: user.id,
        },
      });
      workspaceId = workspace.id;

      // 3. Create WorkspaceMember
      await prisma.workspaceMember.create({
        data: {
          userId: user.id,
          workspaceId: workspace.id,
          role: "SUPER_ADMIN",
        },
      });
    } else {
      workspaceId = existingWorkspace.id;
    }

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set(
      "flowpilot_session",
      JSON.stringify({ name, email, authenticated: true, userId: user.id, workspaceId }),
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      }
    );

    return { success: true, userId: user.id };
  } catch (err: any) {
    console.error("Error creating user/workspace in DB:", err);
    return { success: false, message: err.message || "Failed to sync database user record." };
  }
}

export async function setServerSession(name: string, email: string) {
  const cookieStore = await cookies();
  cookieStore.set(
    "flowpilot_session",
    JSON.stringify({ name, email, authenticated: true }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    }
  );
  return { success: true };
}
