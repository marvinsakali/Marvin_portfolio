import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../lib/portfolio";
import portrait from "../assets/portrait-placeholder.webp";
import Toolkit from "../components/Toolkit";

export default function About() {
  return (
    <>
      <section className="wrap page about">
        <div>
          <h1>About me</h1>
          <p className="lead">I’m Marvin Sakali, a geospatial software engineer based in the {profile.location}.</p>
          <p>I work at the intersection of geography and technology. I build tools to process satellite imagery, query spatial databases and explore data on interactive maps.</p>
          <p>I start with the question someone needs to answer. Sometimes that calls for a web map. Other times, a well-designed query or an automated workflow is the better tool.</p>
          <p>I write field notes and guides about the decisions behind the work, from choosing a projection to making a spatial query faster.</p>
          {profile.experience && <section><h2>Experience</h2><p>{profile.experience}</p></section>}
          {profile.education && <section><h2>Education</h2><p>{profile.education}</p></section>}
          <div className="hero-links">
            <Link className="primary" to="/projects">View my work <ArrowRight size={18} /></Link>
            {profile.cv && <a className="more" href={profile.cv} download>Download CV <Download size={18} /></a>}
          </div>
        </div>
        <div className="about-photo"><img src={portrait} alt="" /></div>
      </section>
      <Toolkit />
    </>
  );
}
