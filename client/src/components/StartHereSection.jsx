import { CodeXml, Compass, ScanSearch, UsersRound } from "lucide-react";

const services = [
  [Compass, "Technical consulting", "Clarify requirements and choose an architecture for a geospatial project."],
  [CodeXml, "Software engineering", "Build mapping applications, APIs, dashboards and spatial data platforms."],
  [ScanSearch, "Technical reviews", "Find bottlenecks in GIS workflows, PostGIS queries and web maps."],
  [UsersRound, "Collaboration", "Partner with teams on research, prototypes and long-term engineering work."],
];

export default function StartHereSection() {
  return (
    <section className="services">
      <div className="wrap service-grid">
        <h2>What I do</h2>
        {services.map(([Icon, name, text]) => (
          <div key={name}>
            <Icon size={27} strokeWidth={1.6} />
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
