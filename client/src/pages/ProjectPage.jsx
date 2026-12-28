import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects, recordPath } from "../lib/portfolio";
import NotFound from "../components/NotFound";

export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) return <NotFound />;
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap page study">
      <Link className="more" to="/projects"><ArrowLeft size={18} /> All projects</Link>
      <div className="study-grid">
        <div>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <dl>
            <dt>Focus</dt><dd>{project.category}</dd>
            <dt>Built with</dt><dd>{project.stack.join(", ")}</dd>
          </dl>
          <div className="flex flex-wrap gap-6">
            <Link className="more" to={project.demo || "/work?focus=" + slug}>
              {project.demo ? "Open the Atlas" : "Show on Atlas"} <ArrowUpRight size={18} />
            </Link>
            {project.link && <a className="more" href={project.link} target="_blank" rel="noreferrer">
              Live project <ArrowUpRight size={18} />
            </a>}
            {project.source && <a className="more" href={project.source}>Source code <ArrowUpRight size={18} /></a>}
          </div>
        </div>
        <img src={project.image} alt="" />
      </div>
      <div className="study-copy">
        <section><h2>The challenge</h2><p>{project.challenge}</p></section>
        <section><h2>My approach</h2><p>{project.approach}</p></section>
        <section><h2>How it works</h2><p>{project.output}</p></section>
        {project.outcome && <section><h2>Impact</h2><p>{project.outcome}</p></section>}
      </div>
      <Link className="more" to={recordPath(next)}>Next project: {next.title} <ArrowRight size={18} /></Link>
    </article>
  );
}
