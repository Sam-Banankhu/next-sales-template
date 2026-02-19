// app/api/[...slug]/route.ts (already provided, no change for cookies handling)
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000/api/v1";

export async function GET(request: NextRequest) {
  return proxyRequest(request);
}

export async function POST(request: NextRequest) {
  return proxyRequest(request);
}

export async function PUT(request: NextRequest) {
  return proxyRequest(request);
}

export async function PATCH(request: NextRequest) {
  return proxyRequest(request);
}

export async function DELETE(request: NextRequest) {
  return proxyRequest(request);
}

async function proxyRequest(request: NextRequest) {
  const { method } = request;
  const path = request.nextUrl.pathname.replace("/api/", "");

  const url = `${BACKEND_URL}/${path}${request.nextUrl.search}`;

  const headers = new Headers(request.headers);
  headers.delete("host"); // avoid confusion

  let body: any = null;
  if (method !== "GET" && method !== "HEAD") {
    try {
      body = await request.json();
    } catch (e) {
      // no json → maybe form data or empty
    }
  }

  try {
    const backendRes = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      redirect: "manual",
    });

    const contentType = backendRes.headers.get("content-type") || "";

    let data;
    if (contentType.includes("application/json")) {
      data = await backendRes.json();
    } else {
      data = await backendRes.text();
    }

    const response = NextResponse.json(data, { status: backendRes.status });

    // Forward important headers (cookies, auth, etc.)
    backendRes.headers.forEach((value, key) => {
      if (
        key.toLowerCase() === "set-cookie" ||
        key.toLowerCase() === "content-type" ||
        key.toLowerCase().startsWith("x-")
      ) {
        response.headers.set(key, value);
      }
    });

    return response;
  } catch (err) {
    console.error("Proxy error:", err);
    return NextResponse.json(
      { error: "Backend connection failed" },
      { status: 502 }
    );
  }
}