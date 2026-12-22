import { siJavascript, siReact, siTailwindcss, siPython, siExpress, siPostgresql, siGithub, siFastapi, siDjango, siTypescript, siVercel } from "simple-icons";
import ToolGroup from "./ToolGroup";

const tools = [
  [siReact, "React"], [siJavascript, "JavaScript"], [siTypescript, "TypeScript"],
  [siTailwindcss, "Tailwind CSS"], [siPython, "Python"], [siExpress, "Express"],
  [siPostgresql, "PostgreSQL"], [siDjango, "Django"], [siFastapi, "FastAPI"],
  [siGithub, "GitHub"], [siVercel, "Vercel"],
];

export default function SoftwareTechStack() {
  return <ToolGroup heading="Software engineering" tools={tools} />;
}
