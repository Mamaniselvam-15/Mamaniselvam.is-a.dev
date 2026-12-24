import fs from "node:fs";
import path from "node:path";
import Site from "@/components/Site";

export default function Page() {
  // Put your résumé at public/resume.pdf and rebuild: the download buttons appear automatically.
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  return <Site hasResume={hasResume} />;
}
