import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyAdminRequest } from "@/lib/adminAuth";
import { isFirebaseAdminConfigured } from "@/lib/firebaseAdmin";
import { getRecommendedConfig, saveRecommendedConfig, RECOMMENDED_MAX } from "@/lib/data/settings";

export async function GET(request) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const config = await getRecommendedConfig();
    return NextResponse.json({ config, max: RECOMMENDED_MAX, ...(isFirebaseAdminConfigured() ? {} : { _mockData: true }) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  if (!verifyAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
  }

  const body = await request.json().catch(() => ({}));
  if (body.productIds && (!Array.isArray(body.productIds) || body.productIds.length > RECOMMENDED_MAX)) {
    return NextResponse.json({ error: `Pick at most ${RECOMMENDED_MAX} products` }, { status: 400 });
  }

  try {
    const config = await saveRecommendedConfig(body);
    revalidatePath("/");
    return NextResponse.json({ config });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
