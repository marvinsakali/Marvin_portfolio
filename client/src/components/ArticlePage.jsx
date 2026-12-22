import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { TYPE_META, formatCoords, formatDate } from "../lib/atlas";
import { writing } from "../lib/portfolio";
import { loadContent } from "../lib/content";
import NotFound from "./NotFound";

export default function ArticlePage({ type }) {
  const { slug } = useParams();
  const record = writing.find((item) => item.slug === slug && item.type === type);
  const doc = loadContent(record?.body_path);
  if (!record || !doc) return <NotFound />;

  return (
    <article className="wrap page reading">
      <Link to={"/writing?type=" + type} className="more"><ArrowLeft size={18} /> {TYPE_META[type].plural}</Link>
      <h1>{record.title}</h1>
      <p className="lead">{record.summary}</p>
      <div className="reading-grid">
        <div className="prose-field" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <aside>
          <dl>
            <dt>Published</dt><dd>{formatDate(record.date)}</dd>
            <dt>Reading time</dt><dd>{doc.readingMinutes} min</dd>
            <dt>Topics</dt><dd>{record.tags.join(", ")}</dd>
            <dt>Coordinates</dt><dd>{formatCoords(record.lng, record.lat)}</dd>
          </dl>
          <Link className="more" to={"/work?focus=" + slug}>Show on Atlas <ArrowUpRight size={18} /></Link>
        </aside>
      </div>
    </article>
  );
}
