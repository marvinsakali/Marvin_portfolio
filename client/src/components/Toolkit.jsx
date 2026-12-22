import GisTechStack from "./GisTechStack";
import SoftwareTechStack from "./SoftwareTechStack";

export default function Toolkit() {
  return (
    <section className="wrap band toolkit">
      <h2>Skills & toolkit</h2>
      <div className="tool-groups"><GisTechStack /><SoftwareTechStack /></div>
    </section>
  );
}
