import { memo } from "react";
import before from "../assets/utah-before.jpg";
import after from "../assets/utah-after.jpg";
import nbr from "../assets/utah-nbr.jpg";
import { duration } from "./workflowData";

const cycle = { dur: duration + "s", repeatCount: "indefinite" };
const ink = "var(--edge)";
const signal = "var(--signal)";
const top = "var(--top)";
const left = "var(--left)";
const right = "var(--right)";

// Local time is expressed in fractions of the same loop for every SVG layer.
function Fade({ start, end, low = 0, high = 1 }) {
  return <animate {...cycle} attributeName="opacity"
    keyTimes={[0, start, start + .025, end - .025, end, 1].join(";")}
    values={[low, low, high, high, low, low].join(";")} />;
}

function Transfer({ path, start }) {
  return (
    <g>
      <path d={path} fill="none" stroke="var(--wire)" strokeWidth="2" />
      <path d={path} fill="none" stroke={signal} pathLength="1" strokeDasharray="1" strokeWidth="3">
        <animate {...cycle} attributeName="stroke-dashoffset" values="1;1;0;0;1"
          keyTimes={[0, start, start + .1, .97, 1].join(";")} />
      </path>
      {[0, .016, .032].map((offset) => {
        const time = start + offset;
        return (
          <circle key={offset} r="5" fill={signal} stroke={top} strokeWidth="1.5">
            <Fade start={time} end={time + .1} />
            <animateMotion {...cycle} path={path} calcMode="linear" keyPoints="0;0;1;1"
              keyTimes={[0, time, time + .1, 1].join(";")} />
          </circle>
        );
      })}
    </g>
  );
}

function Panel() {
  return (
    <g>
      <path d="M29 -4H55V5H29Z" fill={right} />
      <rect x="45" y="-26" width="78" height="52" rx="2" fill={right} />
      <rect x="43" y="-29" width="78" height="52" rx="2" fill={top} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={"translate(" + (47 + i * 24) + " -25)"}>
          <rect width="22" height="44" fill="#304859" stroke="#263c4d" />
          <path d="M0 11H22M0 22H22M0 33H22M11 0V44" stroke="#9aafbd" strokeWidth="1" />
          <path d="M0 0H22L0 44Z" fill="#fff" opacity=".09" stroke="none" />
        </g>
      ))}
    </g>
  );
}

function Acquisition() {
  return (
    <g>
      <ellipse cx="124" cy="277" rx="91" ry="31" fill="var(--shadow)" opacity=".16" stroke="none" filter="url(#soft-shadow)" />
      <g transform="translate(124 246)">
        {[19, 10, 1].map((dy) => (
          <g key={dy} transform={"translate(0 " + dy + ")"}>
            <path d="M-107 0V6L0 63 107 6V0" fill={dy === 10 ? signal : right} />
            <path d="M-107 0V6L0 63V57Z" fill={dy === 10 ? "#91eab8" : left} />
            <path d="M-107 0 0 -57 107 0 0 57Z" fill={top} />
          </g>
        ))}
        <g transform="matrix(.5 .266 -.5 .266 0 -53.2)" stroke="none">
          <image href={before} width="200" height="200" preserveAspectRatio="xMidYMid slice" />
          <image href={after} width="200" height="200" preserveAspectRatio="xMidYMid slice">
            <Fade start={.126} end={.995} />
          </image>
          <path d="M50 0V200M100 0V200M150 0V200M0 50H200M0 100H200M0 150H200" fill="none" stroke="#fff" opacity=".4" />
        </g>
      </g>
      <g stroke="none">
        <path d="M119 132 21 246 124 302 227 246 129 132Z" fill="url(#scan-light)">
          <Fade start={.005} end={.24} low=".17" high=".6" />
        </path>
        <path d="M124 133 22 246 124 301 226 246 124 133" fill="none" stroke={signal} strokeDasharray="5 5" opacity=".6" />
        <g>
          <Fade start={.005} end={.218} />
          <path fill="#63ffb3" fillOpacity=".35" d="M124 134 24 246 124 299Z">
            <animate {...cycle} attributeName="d" keyTimes="0;.02;.2;1" values="M124 134 24 246 124 299Z;M124 134 24 246 124 299Z;M124 134 124 193 224 246Z;M124 134 124 193 224 246Z" />
          </path>
          <path d="M24 246 124 299" stroke="#a5ffcf" strokeWidth="4">
            <animateTransform {...cycle} attributeName="transform" type="translate" values="0 0;0 0;100 -53;100 -53" keyTimes="0;.02;.2;1" />
          </path>
        </g>
      </g>
      <g transform="translate(124 87)">
        <g transform="rotate(-18)">
          <Panel />
          <g transform="scale(-1 1)"><Panel /></g>
        </g>
        <path d="M-10 -25V-48M10 -25V-42" strokeWidth="3" />
        <ellipse rx="15" ry="6" cy="-47" fill={top} transform="rotate(-16 0 -47)" />
        <path d="M-34 -20 0 -38 34 -20 0 -2Z" fill={top} />
        <path d="M-34 -20 0 -2V33L-34 15Z" fill={left} />
        <path d="M0 -2 34 -20V15L0 33Z" fill={right} />
        <path d="M-28 -11 -8 0V21L-28 10Z" fill={top} />
        <path d="M8 1 27 -9M8 7 27 -3M8 13 27 3" strokeWidth="2.5" />
        <path d="M-18 25V39C-18 51 18 51 18 39V25" fill={left} />
        <ellipse cy="26" rx="18" ry="8" fill={right} />
        <ellipse cy="40" rx="18" ry="8" fill="#253a42" />
        <ellipse cy="41" rx="10" ry="4" fill="#85efba" stroke={signal} />
      </g>
    </g>
  );
}

function Cleaning() {
  return (
    <g transform="translate(354 107)">
      <ellipse cy="80" rx="75" ry="25" fill="var(--shadow)" opacity=".15" filter="url(#soft-shadow)" stroke="none" />
      {[2, 1, 0].map((level) => (
        <g key={level} transform={"translate(0 " + level * 26 + ")"}>
          <path d="M-75 0V18L0 58 75 18V0" fill={right} />
          <path d="M-75 0V18L0 58V40Z" fill={left} />
          <path d="M-75 0 0 -40 75 0 0 40Z" fill={top} />
          <g transform="matrix(1 .533 0 1 -75 0)">
            <rect x="9" y="6" width="28" height="6" rx="2" fill={ink} stroke="none" />
            {[47, 56, 65].map((x) => <circle key={x} cx={x} cy="9" r="2.7" stroke="none" fill={signal}>
              <Fade start={.24 + level * .04} end={.54 + level * .04} low=".4" />
            </circle>)}
          </g>
          <g transform="matrix(1 -.533 0 1 0 40)">
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={"M" + (15 + i * 4) + " 5v8"} />)}
          </g>
        </g>
      ))}
      <g transform="matrix(.77 .41 -.77 .41 0 -32.8)" stroke="none">
        {Array.from({ length: 64 }, (_, i) => {
          const masked = [10, 11, 17, 18, 19, 20, 26, 27, 28, 44, 45, 53].includes(i);
          return (
            <rect key={i} x={i % 8 * 10} y={Math.floor(i / 8) * 10} width="8" height="8"
              fill={masked ? ink : signal} opacity={masked ? 1 : .32 + (i * 17 % 11) * .06}>
              {masked && <Fade start={.26 + (i % 8) * .015} end={.99} low="1" high=".04" />}
            </rect>
          );
        })}
        <path d="M0 0V80" stroke={signal} strokeWidth="3">
          <Fade start={.25} end={.405} />
          <animateTransform {...cycle} attributeName="transform" type="translate" keyTimes="0;.26;.38;1" values="0;0;80;80" />
        </path>
      </g>
    </g>
  );
}

function Analysis() {
  return (
    <g transform="translate(331 315)">
      <ellipse cy="38" rx="92" ry="33" fill="var(--shadow)" opacity=".16" stroke="none" filter="url(#soft-shadow)" />
      <path d="M-98 5 0 57 98 5V16L0 68 -98 16Z" fill={right} />
      <path d="M-98 5 0 -47 98 5 0 57Z" fill={top} />
      {[-1, 1].map((side) => (
        <g key={side} transform={"scale(" + side + " 1)"}>
          {Array.from({length: 8}, (_, i) => (
            <path key={i} transform={"translate(" + (i*8) + " " + (-i*4.25) + ")"}
              d="M10 1V33L22 39" stroke={signal} strokeWidth="4" fill="none" />
          ))}
          <path d="M0 17 71 -21V-31L0 7Z" fill={left} />
        </g>
      ))}
      <path d="M-71 -31 0 -69 71 -31 0 7Z" fill={top} />
      <path d="M-55 -31 0 -60 55 -31 0 -2Z" fill={signal} stroke="none">
        <Fade start={.50} end={.75} low=".12" high=".38" />
      </path>
      <text transform="matrix(.94 -.5 .94 .5 -1 -26)" textAnchor="middle" fontWeight="800" fontSize="24" fill="var(--ink)" stroke="none">NBR</text>
      {[-1, 1].map((side) => (
        <g key={side} transform={"scale(" + side + " 1)"}>
          {Array.from({length: 8}, (_, i) => (
            <circle key={i} r="3" fill="#bdffd6" stroke="none">
              <Fade start={.502 + i * .013} end={.606 + i * .013} />
              <animateMotion {...cycle} calcMode="linear" keyPoints="0;0;1;1"
                keyTimes={[0, .502 + i * .013, .606 + i * .013, 1].join(";")}
                path={"M" + (10 + i*8) + " " + (19 - i*4.25) + "v14l12 6"} />
            </circle>
          ))}
        </g>
      ))}
    </g>
  );
}

function Output() {
  return (
    <g transform="translate(465 146)">
      <path d="M-3 138 85 186 248 100 160 50Z" stroke="none" fill="var(--shadow)" opacity=".2" filter="url(#soft-shadow)" />
      <path d="M-4 124V-2L154 -86 160 -83V44L0 129Z" fill={right} />
      <g transform="matrix(1 -.533 0 1 0 0)">
        <rect width="160" height="130" rx="5" fill={top} />
        <rect x="7" y="9" width="146" height="112" fill="#213137" />
        <clipPath id="map-window"><rect x="8" y="10" width="144" height="110" /></clipPath>
        <g clipPath="url(#map-window)" stroke="none">
          <image href={before} x="8" y="10" width="144" height="135" />
          <image href={after} x="8" y="10" width="144" height="135">
            <Fade start={.17} end={.999} />
          </image>
          <clipPath id="index-reveal">
            <rect x="8" y="10" width="144" height="110">
              <animate {...cycle} attributeName="width" values="0;0;144;144" keyTimes="0;.755;.88;1" />
            </rect>
          </clipPath>
          <g clipPath="url(#index-reveal)">
            <Fade start={.72} end={.999} />
            <image href={nbr} x="8" y="10" width="144" height="144" />
            <rect x="15" y="99" width="67" height="14" rx="2" fill="#18282d" />
            <rect x="19" y="103" width="6" height="6" fill="#efc987" />
            <text x="29" y="109.5" fontSize="10" fill="white" fontWeight="650">Burn scar</text>
          </g>
        </g>
        <circle cx="80" cy="5" r="1.5" fill={ink} />
      </g>
      <path d="M0 130 86 176 246 91V97L86 182 0 136Z" fill={right} />
      <g transform="matrix(1 -.533 1 .533 0 130)">
        <rect width="160" height="86" rx="3" fill={top} />
        {Array.from({length: 5}, (_, i) => (
          <path key={i} d={"M13 " + (14+i*9) + "h134"} stroke={ink} strokeWidth="6" strokeDasharray="8 2" strokeLinecap="butt" />
        ))}
        <rect x="57" y="58" width="46" height="22" rx="2" fill={left} />
      </g>
    </g>
  );
}

function WorkflowScene() {
  return (
    <g stroke={ink} strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="scan-light" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={signal} stopOpacity=".15" />
          <stop offset="1" stopColor={signal} stopOpacity=".8" />
        </linearGradient>
        <filter id="soft-shadow" x="-40%" y="-60%" width="180%" height="240%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <Transfer path="M190 250 306 188" start={.17} />
      <Transfer path="M403 178 443 199Q452 204 443 209L349 260" start={.414} />
      <Transfer path="M398 340 423 353Q430 357 437 353L520 308" start={.66} />
      <Acquisition />
      <Cleaning />
      <Analysis />
      <Output />
    </g>
  );
}

export default memo(WorkflowScene);
