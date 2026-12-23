import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { uploadPermission } from "@/lib/admin/cloudinary";

export async function POST() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Please log in again." }, { status: 401 });
  }
  try {
    return NextResponse.json(uploadPermission());
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Picture storage is not set up." }, { status: 500 });
  }
}