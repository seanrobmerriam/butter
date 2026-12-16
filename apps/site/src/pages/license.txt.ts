import license from "../../../../LICENSE?raw";
import notices from "../../../../THIRD_PARTY_NOTICES.md?raw";

export function GET() {
  return new Response([license, notices].join("\n\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
