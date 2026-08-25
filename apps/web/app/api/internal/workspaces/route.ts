import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export const GET = async () => {
  const workspaces = await prisma.project.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
    },
    take: 50,
  });

  return NextResponse.json(workspaces);
};
