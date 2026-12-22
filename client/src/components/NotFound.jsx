import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>Page not found</h1>
      <Link to="/" className="more"><ArrowLeft size={18} /> Return home</Link>
    </div>
  );
}
