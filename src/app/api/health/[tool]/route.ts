import { NextRequest, NextResponse } from "next/server";
import { TOOLS } from "@/lib/tools.config";

/** GET /api/health/[tool]
 *  Pings the tool's configured URL and returns { online, latency, url }.
 *  Used by ToolFrame status dots and Sidebar indicators.
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: { tool: string } }
) {
  const toolConfig = TOOLS.find((t) => t.id === params.tool);

  if (!toolConfig) {
    return NextResponse.json({ error: "Unknown tool" }, { status: 404 });
  }

  const start = Date.now();
  try {
    const res = await fetch(toolConfig.url, {
      method: "HEAD",
      signal: AbortSignal.timeout(4000), // 4 s timeout
      cache: "no-store",
    });
    const latency = Date.now() - start;
    return NextResponse.json({
      online: res.ok || res.status < 500,
      latency,
      url: toolConfig.url,
      status: res.status,
    });
  } catch {
    return NextResponse.json({
      online: false,
      latency: Date.now() - start,
      url: toolConfig.url,
      error: "unreachable",
    });
  }
}
