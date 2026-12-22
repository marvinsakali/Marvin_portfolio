import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { projects, writing } from "../lib/portfolio";
import { RecordCard } from "./RecordCard";

const projectFilters = [["", "All"], ["Geospatial", "Geospatial"], ["Software Engineering", "Software engineering"]];
const writingFilters = [["", "All"], ["note", "Field notes"], ["guide", "Field guides"]];

export default function RecordList({ projectsOnly = false }) {
  const [params, setParams] = useSearchParams();
  const filters = projectsOnly ? projectFilters : writingFilters;
  const filter = filters.find(([key]) => key === params.get("type"))?.[0] || "";
  const query = params.get("q") || "";
  const visible = (projectsOnly ? projects : writing).filter((item) => {
    if (filter && filter !== (projectsOnly ? item.domain : item.type)) return false;
    return [item.title, item.summary, item.category, ...item.tags, ...item.stack]
      .join(" ").toLowerCase().includes(query.toLowerCase().trim());
  });

  function setField(field, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(field, value);
    else next.delete(field);
    setParams(next, { replace: true });
  }

  return (
    <section className="wrap page">
      <div className="section-bar">
        <div>
          <h1>{projectsOnly ? "Projects" : "Writing"}</h1>
          <p className="lead">{projectsOnly
            ? "Spatial data pipelines, interactive maps and full-stack applications."
            : "Field notes and practical guides on building geospatial software."}</p>
        </div>
        <Link className="more" to={projectsOnly ? "/work?type=project" : "/work?type=note,guide"}>Explore the Atlas <ArrowUpRight size={18} /></Link>
      </div>
      <div className="filters">
        <div className="tabs" role="group" aria-label="Filter by category">
          {filters.map(([key, label]) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setField("type", key)}>{label}</button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input type="search" aria-label="Search by title, tag or tool" value={query} placeholder={projectsOnly ? "Search projects" : "Search writing"}
            onChange={(event) => setField("q", event.target.value)} />
        </label>
      </div>
      <div className={projectsOnly ? "cards projects" : "cards"}>
        {visible.map((item) => <RecordCard key={item.id} record={item} />)}
      </div>
      {!visible.length && <div className="empty" role="status">
        <p>No matches for these filters.</p>
        <button className="more" onClick={() => setParams({})}>Clear filters</button>
      </div>}
    </section>
  );
}
