import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import WorkflowScene from "./WorkflowScene";
import { stages, duration } from "./workflowData";
import "./BurnWorkflow.css";

const stepLength = duration / stages.length;
const reducedMotion = "(prefers-reduced-motion: reduce)";

export default function BurnWorkflow() {
  const scene = useRef(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(() => !matchMedia(reducedMotion).matches);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(scene.current);
    const motion = matchMedia(reducedMotion);
    const stop = () => { if (motion.matches) setPlaying(false); };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);

  // SVG owns the timeline. React only updates the caption at the stage boundaries.
  useEffect(() => {
    const svg = scene.current;
    if (!playing || !visible) {
      svg.pauseAnimations();
      return;
    }
    svg.unpauseAnimations();
    const timer = setInterval(() => {
      setStep(Math.floor((svg.getCurrentTime() % duration) / stepLength));
    }, 100);
    return () => clearInterval(timer);
  }, [playing, visible]);

  function select(index) {
    scene.current.pauseAnimations();
    scene.current.setCurrentTime((index + 0.57) * stepLength);
    setStep(index);
    setPlaying(false);
  }

  return (
    <figure className="workflow" aria-label="Satellite imagery to burn scar map">
      <div className="workflow-diagram">
        <svg ref={scene} viewBox="0 0 720 456" aria-hidden="true" focusable="false">
          <WorkflowScene />
        </svg>
        {stages.map(({ name, caption, x, y }, index) => (
          <button key={name} type="button" className="workflow-step"
            style={{ left: x + "%", top: y + "%" }} aria-pressed={step === index}
            aria-label={name + ": " + caption} onClick={() => select(index)}>
            <span>0{index + 1}</span> {name}
          </button>
        ))}
      </div>
      <figcaption>
        <button type="button" className="workflow-play" onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause GIS workflow" : "Play GIS workflow"}>
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
        <div>
          <p>{stages[step].caption}</p>
          <a href="https://science.nasa.gov/mission/landsat/hls-vegetation-indices/">
            Cottonwood Fire, Utah · NASA Landsat / Ross Walter
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
