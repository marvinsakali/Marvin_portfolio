import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CircleArrowRight, MapPin, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile, projects, writing, recordPath } from "../lib/portfolio";
import BurnWorkflow from "../components/BurnWorkflow";
import BrandIcon from "../components/BrandIcon";
import StartHereSection from "../components/StartHereSection";
import { RecordCard } from "../components/RecordCard";
import Toolkit from "../components/Toolkit";

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="introduction">
          <h1><span className="hello">Hello, I’m </span>Marvin <span>Sakali</span></h1>
          <p className="role">Geospatial Software Engineer</p>
          <p className="summary">I build geospatial applications, interactive maps, and data pipelines that turn complex spatial data into insights people can act on.</p>
          <div className="hero-links">
            <a className="primary" href="#selected">View my work <ArrowRight size={19} /></a>
            <Link className="plain-link" to="/about">About me <CircleArrowRight size={18} /></Link>
          </div>
          <div className="social">
            <span><MapPin size={17} /> Based in the {profile.location}</span>
            <a href={profile.github} aria-label="GitHub"><BrandIcon icon={siGithub} size={19} /></a>
            <a href={"mailto:" + profile.email} aria-label="Email Marvin"><Mail size={21} /></a>
          </div>
        </div>
        <BurnWorkflow />
      </div>
    </section>
  );
}

function Selected() {
  return (
    <section className="wrap selected" id="selected" aria-labelledby="work-heading">
      <div className="selection-intro">
        <h2 id="work-heading">Selected<br /> projects</h2>
        <p>A selection of my work in geospatial systems and software engineering.</p>
        <Link className="more" to="/projects">View all projects <ArrowRight size={18} /></Link>
      </div>
      {projects.slice(0, 3).map((item, index) => (
        <Link className="feature" key={item.id} to={recordPath(item)}>
          <div className="feature-head">
            <span className="number">0{index + 1}</span>
            <div><h3>{item.title}</h3><p>{item.category}</p></div>
            <ArrowUpRight size={19} />
          </div>
          <div className="picture"><img src={item.image} alt="" /></div>
        </Link>
      ))}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Selected />
      <StartHereSection />
      <Toolkit />
      <section className="wrap band">
        <div className="section-bar">
          <h2>Latest writing</h2>
          <Link to="/writing" className="more">All writing <ArrowRight size={18} /></Link>
        </div>
        <div className="cards">
          {writing.slice(0, 3).map((item) => <RecordCard key={item.id} record={item} />)}
        </div>
      </section>
    </>
  );
}
