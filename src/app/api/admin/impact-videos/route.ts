import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const csrPartnerId = searchParams.get("csrPartnerId");

    const whereClause = csrPartnerId ? { csrPartnerId } : {};

    const videos = await prisma.impactVideo.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
      include: {
        csrPartner: {
          select: {
            companyName: true,
            contactEmail: true,
          },
        },
      },
    });

    return NextResponse.json({ videos });
  } catch (error) {
    console.error("Error fetching impact videos:", error);
    return NextResponse.json(
      { error: "Failed to fetch videos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      csrPartnerId,
      title,
      description,
      videoUrl,
      thumbnailUrl,
      duration,
      peopleImpacted,
      mealsServed,
      status,
    } = body;

    if (!csrPartnerId || !title || !videoUrl) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const video = await prisma.impactVideo.create({
      data: {
        csrPartnerId,
        title,
        description: description || null,
        videoUrl,
        thumbnailUrl: thumbnailUrl || null,
        duration: duration ? parseInt(duration) : null,
        peopleImpacted: peopleImpacted ? parseInt(peopleImpacted) : null,
        mealsServed: mealsServed ? parseInt(mealsServed) : null,
        status: status || "draft",
      },
    });

    return NextResponse.json({ video }, { status: 201 });
  } catch (error) {
    console.error("Error creating impact video:", error);
    return NextResponse.json(
      { error: "Failed to create video" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json({ error: "Video ID required" }, { status: 400 });
    }

    // Build update object with only provided fields
    const dataToUpdate: any = {};
    if (updateData.title !== undefined) dataToUpdate.title = updateData.title;
    if (updateData.description !== undefined)
      dataToUpdate.description = updateData.description;
    if (updateData.videoUrl !== undefined)
      dataToUpdate.videoUrl = updateData.videoUrl;
    if (updateData.thumbnailUrl !== undefined)
      dataToUpdate.thumbnailUrl = updateData.thumbnailUrl;
    if (updateData.duration !== undefined)
      dataToUpdate.duration = updateData.duration;
    if (updateData.peopleImpacted !== undefined)
      dataToUpdate.peopleImpacted = updateData.peopleImpacted;
    if (updateData.mealsServed !== undefined)
      dataToUpdate.mealsServed = updateData.mealsServed;
    if (updateData.status !== undefined)
      dataToUpdate.status = updateData.status;

    const video = await prisma.impactVideo.update({
      where: { id },
      data: dataToUpdate,
    });

    return NextResponse.json({ success: true, video });
  } catch (error) {
    console.error("Error updating impact video:", error);
    return NextResponse.json(
      { error: "Failed to update video" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Video ID required" }, { status: 400 });
    }

    await prisma.impactVideo.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting impact video:", error);
    return NextResponse.json(
      { error: "Failed to delete video" },
      { status: 500 }
    );
  }
}
