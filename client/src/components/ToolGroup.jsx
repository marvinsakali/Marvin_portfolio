import BrandIcon from "./BrandIcon";

export default function ToolGroup({ heading, tools }) {
  return (
    <div>
      <h3>{heading}</h3>
      <ul>{tools.map(([icon, name]) => (
        <li key={name}><BrandIcon icon={icon} />{name}</li>
      ))}</ul>
    </div>
  );
}
