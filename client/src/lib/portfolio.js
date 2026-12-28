import burn from "../assets/wildfire.jpg";
import globe from "../assets/orbit.jpg";
import resume from "../assets/desk.jpg";
import news from "../assets/press.jpg";
import city from "../assets/city.jpg";
import map from "../assets/map.jpg";
import servers from "../assets/servers.jpg";
import valley from "../assets/valley.jpg";
import { sampleFeatures } from "./features.queries";
import { TYPE_META } from "./atlas";

export const profile = {
  name: "Marvin Sakali",
  location: "USA",
  email: "marvinsakali09@gmail.com",
  github: "https://github.com/marvinsakali",
  // Optional until verified.
  linkedin: null,
  cv: null,
  education: null,
  experience: null,
};

const studies = {
  "burn-scar-index": {
    image: burn,
    category: "Remote sensing",
    challenge: "A wildfire can leave an irregular footprint across a landscape. How can you pick out those changes across an entire satellite scene without tracing the perimeter by hand?",
    approach: "I use the near-infrared and shortwave-infrared bands of Sentinel-2 imagery to calculate the Normalized Burn Ratio. Healthy vegetation and burned ground reflect these wavelengths differently. The ratio makes that contrast easier to see.",
    output: "The Python pipeline automates raster processing with GDAL. GeoPandas and PostGIS support spatial analysis of the areas flagged by the index.",
  },
  "atlas-portfolio": {
    image: globe,
    category: "Interactive mapping",
    challenge: "Projects, field notes and guides usually live on separate pages. I wanted a reader to be able to follow the connections between them by location as well as by topic.",
    approach: "I gave each record a location and a shared set of fields. React handles search, layer filters and time, while MapLibre draws the matching points. Selecting a record connects its place on the map to the full story.",
    output: "Readers can explore the same work as a list or a map. The Atlas keeps the current view and filters in the URL so a particular selection can be shared.",
    demo: "/work",
    source: "https://github.com/marvinsakali/Marvin_portfolio",
  },
  "eduscholar": {
    image: city,
    category: "Education platform",
    challenge: "Students often have to search across disconnected resources to find learning materials and scholarship opportunities. The goal was to make that discovery flow easier to navigate.",
    approach: "I built a focused web experience in React and connected it to a Node.js and Express backend for structured content and account-ready workflows.",
    output: "EduScholar gives students a single place to discover academic resources and scholarship opportunities, with a responsive interface that works across screen sizes.",
  },
  "project-management": {
    image: servers,
    category: "Productivity application",
    challenge: "Project work becomes difficult to coordinate when tasks, ownership and progress are scattered across different tools.",
    approach: "I designed a clear workspace around the core project loop: create work, assign responsibility, track status and keep delivery moving.",
    output: "The project management application turns a project into an actionable view of tasks and progress, giving teams a shared place to plan and follow through.",
  },
  "ai-resume-builder": {
    image: resume,
    category: "Full-stack application",
    challenge: "Tailoring a résumé to a job can mean rewriting the same material and repairing the layout every time. The challenge was to keep editing separate from formatting.",
    approach: "I built the editor in React and connected it to a Node.js and Express API. MongoDB stores résumés, and the Hugging Face integration suggests edits to the content.",
    output: "The application brings résumé management, AI-assisted editing and PDF export into one workflow, with a layout designed for applicant tracking systems.",
  },
  "morning-news-automation": {
    image: news,
    category: "Workflow automation",
    challenge: "Technology feeds often cover the same stories. Checking each source individually means sorting through repeated headlines every morning.",
    approach: "I combined RSS feeds in an n8n workflow, using Python to process the entries and remove duplicates before formatting the digest.",
    output: "The workflow delivers a daily roundup by email over SMTP, so the stories can be read together without opening each feed.",
  },
};

export const projects = Object.entries(studies).flatMap(([slug, study]) => {
  const project = sampleFeatures.find((item) => item.slug === slug && item.type === "project");
  return project ? [{ ...project, ...study }] : [];
});

const covers = {
  "postgis-from-zero": city,
  "maplibre-without-the-boilerplate": map,
  "geojson-api-that-stays-fast": valley,
  "one-table-three-records": servers,
};

export const writing = sampleFeatures
  .filter((item) => item.type !== "project")
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((item) => ({
    ...item,
    image: item.coverImage || covers[item.slug],
    category: TYPE_META[item.type].label,
  }));

export const records = [...projects, ...writing];
export const recordPath = (item) => TYPE_META[item.type].route + "/" + item.slug;
