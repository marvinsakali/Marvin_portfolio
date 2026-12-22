import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { recordPath } from "../lib/portfolio";
import { formatDate } from "../lib/atlas";

export function RecordCard({ record }) {
  return (
    <Link to={recordPath(record)} className="story">
      <img src={record.image} loading="lazy" alt="" />
      <div className="story-info">
        <p>{record.category}{record.type !== "project" && "  /  " + formatDate(record.date)}</p>
        <h3>{record.title}</h3>
      </div>
      <ArrowUpRight size={23} />
    </Link>
  );
}
