import React from "react";
import "./biologyStudyFigures.css";

const palette = { green: "#d9f2df", teal: "#d8f0ee", blue: "#e0edfa", amber: "#fff0cf", ink: "#17324d" };

function Node({ x, y, width = 150, label, fill = palette.green, small = false }) {
  return <g>
    <rect x={x} y={y} width={width} height={small ? 48 : 58} rx="14" fill={fill} stroke="#8ba79e" strokeWidth="2" />
    <text x={x + width / 2} y={y + (small ? 30 : 36)} textAnchor="middle" className="bio-figure-label">{label}</text>
  </g>;
}

function Arrow({ x1, y1, x2, y2, label }) {
  return <g>
    <path d={`M${x1} ${y1} L${x2} ${y2}`} fill="none" stroke="#16827a" strokeWidth="3" markerEnd="url(#bio-arrow)" />
    {label && <text x={(x1+x2)/2} y={(y1+y2)/2-8} textAnchor="middle" className="bio-figure-small">{label}</text>}
  </g>;
}

const figures = {
  "habitats-ecosystems": {
    title: "A mangrove food web",
    caption: "The arrows point from food to feeder, showing how energy passes through a mangrove community.",
    label: "Mangrove food web showing leaves, detritus, crabs, shrimp, small fish and snapper",
    children: <>
      <Node x={30} y={45} label="Mangrove leaves" />
      <Node x={30} y={155} label="Dead leaves" fill={palette.amber} />
      <Node x={250} y={45} label="Leaf-eating crab" fill={palette.teal} />
      <Node x={250} y={155} label="Detritus shrimp" fill={palette.teal} />
      <Node x={465} y={100} label="Small fish" fill={palette.blue} />
      <Node x={670} y={100} width={120} label="Snapper" fill={palette.blue} />
      <Arrow x1={180} y1={74} x2={245} y2={74} />
      <Arrow x1={180} y1={184} x2={245} y2={184} />
      <Arrow x1={400} y1={74} x2={460} y2={117} />
      <Arrow x1={400} y1={184} x2={460} y2={140} />
      <Arrow x1={615} y1={129} x2={665} y2={129} />
    </>,
  },
  "sampling-fieldwork": {
    title: "Two ways to sample a habitat",
    caption: "Use random quadrats to estimate plants or other stationary organisms; a belt transect shows how distribution changes across a gradient.",
    label: "Field sampling diagrams showing a quadrat in a habitat and quadrats placed along a transect",
    children: <>
      <text x="190" y="34" textAnchor="middle" className="bio-figure-heading">Random quadrat</text>
      <rect x="45" y="55" width="290" height="150" rx="15" fill="#eef5e5" stroke="#9aaa86" strokeWidth="2" />
      {[0,1,2,3,4,5,6,7,8].map((i) => <circle key={i} cx={75+(i%3)*82} cy={85+Math.floor(i/3)*42} r="7" fill={i%2 ? "#378a55" : "#bd8a36"} />)}
      <rect x="135" y="95" width="100" height="72" fill="none" stroke="#17324d" strokeWidth="3" />
      <text x="185" y="190" textAnchor="middle" className="bio-figure-small">place at random points</text>
      <text x="590" y="34" textAnchor="middle" className="bio-figure-heading">Belt transect</text>
      <path d="M400 175 C475 130 530 150 590 95 S700 72 775 58" fill="none" stroke="#9c7947" strokeWidth="10" strokeLinecap="round" />
      {[0,1,2,3].map(i => <g key={i}><rect x={430+i*82} y={118-i*18} width="55" height="45" fill="none" stroke="#17324d" strokeWidth="2" /><text x={457+i*82} y={145-i*18} textAnchor="middle" className="bio-figure-small">{i+1}</text></g>)}
      <text x="590" y="198" textAnchor="middle" className="bio-figure-small">sample at regular intervals</text>
    </>,
  },
  "feeding-relationships": {
    title: "Energy transfer through a reef food chain",
    caption: "Only part of the energy in one trophic level is available to the next; arrows show the direction of feeding and energy transfer.",
    label: "Caribbean reef food chain from algae to parrotfish to barracuda with energy decreasing at each trophic level",
    children: <>
      <Node x={25} y={90} width={150} label="Algae" />
      <Node x={225} y={90} width={170} label="Parrotfish" fill={palette.teal} />
      <Node x={460} y={90} width={165} label="Barracuda" fill={palette.blue} />
      <Node x={690} y={90} width={100} label="Energy" fill={palette.amber} />
      <Arrow x1={175} y1={119} x2={220} y2={119} />
      <Arrow x1={395} y1={119} x2={455} y2={119} />
      <Arrow x1={625} y1={119} x2={685} y2={119} />
      <text x="98" y="177" textAnchor="middle" className="bio-figure-small">producer</text>
      <text x="310" y="177" textAnchor="middle" className="bio-figure-small">primary consumer</text>
      <text x="542" y="177" textAnchor="middle" className="bio-figure-small">secondary consumer</text>
      <text x="740" y="177" textAnchor="middle" className="bio-figure-small">less available</text>
    </>,
  },
  "interactions-symbiosis": {
    title: "How organisms interact",
    caption: "Describe the effect on each organism before naming the interaction. Caribbean examples include pollinators and flowering plants, and lionfish preying on reef fish.",
    label: "Comparison of mutualism, commensalism and parasitism with effects on each partner",
    children: <>
      <Node x={25} y={55} width={220} label="Mutualism: both benefit" fill={palette.green} />
      <Node x={290} y={55} width={220} label="Commensalism: one benefits" fill={palette.teal} />
      <Node x={555} y={55} width={220} label="Parasitism: host is harmed" fill={palette.amber} />
      <text x="135" y="145" textAnchor="middle" className="bio-figure-heading">pollinator ↔ flower</text>
      <text x="400" y="145" textAnchor="middle" className="bio-figure-heading">shelter-seeking fish → coral</text>
      <text x="665" y="145" textAnchor="middle" className="bio-figure-heading">mosquito → human</text>
      <text x="135" y="184" textAnchor="middle" className="bio-figure-small">+ / +</text>
      <text x="400" y="184" textAnchor="middle" className="bio-figure-small">+ / no clear effect</text>
      <text x="665" y="184" textAnchor="middle" className="bio-figure-small">+ / −</text>
    </>,
  },
  "cycles-conservation": {
    title: "Nitrogen moves through an ecosystem",
    caption: "Bacteria help make nitrogen available to plants. Decomposition returns nitrogen compounds to the soil, while denitrifying bacteria return nitrogen gas to the atmosphere.",
    label: "Simplified nitrogen cycle showing atmospheric nitrogen, soil compounds, plants, animals and decomposers",
    children: <>
      <Node x={300} y={15} width={200} label="Nitrogen in air" fill={palette.blue} />
      <Node x={35} y={105} width={190} label="Nitrates in soil" fill={palette.amber} />
      <Node x={300} y={105} width={200} label="Plants" />
      <Node x={575} y={105} width={190} label="Animals" fill={palette.teal} />
      <Node x={300} y={195} width={200} label="Decomposers" fill={palette.amber} small />
      <Arrow x1={300} y1={50} x2={215} y2={120} label="nitrogen-fixing bacteria" />
      <Arrow x1={225} y1={134} x2={295} y2={134} />
      <Arrow x1={500} y1={134} x2={570} y2={134} />
      <Arrow x1={665} y1={165} x2={490} y2={216} label="waste and decay" />
      <Arrow x1={300} y1={218} x2={225} y2={165} label="nitrifying bacteria" />
      <Arrow x1={500} y1={207} x2={520} y2={55} label="denitrifying bacteria" />
    </>,
  },
  "transport-in-plants-and-humans": {
    title: "Water and sugars move through a plant",
    caption: "Xylem carries water and mineral ions mainly upwards. Phloem moves dissolved sugars from sources, such as leaves, to places where they are used or stored.",
    label: "Plant transport diagram comparing upward water flow in xylem and sugar movement in phloem",
    children: <>
      <path d="M400 38v166" stroke="#3b9159" strokeWidth="18" strokeLinecap="round" />
      <path d="M400 96 C350 80 320 55 300 36 M400 110 C455 88 485 60 500 37" fill="none" stroke="#3b9159" strokeWidth="10" strokeLinecap="round" />
      <path d="M385 190V55" stroke="#247ab0" strokeWidth="7" markerEnd="url(#bio-arrow)" />
      <path d="M414 60V185" stroke="#d2952d" strokeWidth="7" markerEnd="url(#bio-arrow)" />
      <text x="160" y="75" className="bio-figure-heading">Leaves make sugars</text>
      <path d="M300 80H205" stroke="#d2952d" strokeWidth="3" markerEnd="url(#bio-arrow)" />
      <text x="65" y="115" className="bio-figure-small">phloem: sugars to sinks</text>
      <text x="540" y="90" className="bio-figure-small">xylem: water and minerals</text>
      <text x="545" y="115" className="bio-figure-small">from roots to leaves</text>
      <path d="M400 204v30" stroke="#8b6846" strokeWidth="16" />
      <path d="M385 223h30" stroke="#247ab0" strokeWidth="5" markerEnd="url(#bio-arrow)" />
      <text x="400" y="258" textAnchor="middle" className="bio-figure-small">roots absorb water and minerals</text>
    </>,
  },
  "dna-and-inheritance": {
    title: "From DNA to a simple inheritance prediction",
    caption: "A gene is part of DNA. A Punnett square combines the possible gametes; it predicts probabilities, not the exact outcome in a small family.",
    label: "Diagram linking DNA to a gene and showing a Punnett square for Tt crossed with tt",
    children: <>
      <Node x={20} y={35} width={135} label="Chromosome" fill={palette.blue} />
      <Node x={190} y={35} width={100} label="Gene" fill={palette.teal} />
      <Arrow x1={155} y1={64} x2={185} y2={64} />
      <text x="355" y="34" textAnchor="middle" className="bio-figure-heading">Tt × tt</text>
      <text x="330" y="75" textAnchor="middle" className="bio-figure-small">T</text><text x="390" y="75" textAnchor="middle" className="bio-figure-small">t</text>
      <text x="290" y="115" textAnchor="middle" className="bio-figure-small">t</text><text x="290" y="165" textAnchor="middle" className="bio-figure-small">t</text>
      <rect x="305" y="88" width="110" height="90" fill="#fff" stroke="#71869a" strokeWidth="2" />
      <path d="M360 88v90M305 133h110" stroke="#71869a" strokeWidth="2" />
      <text x="332" y="119" textAnchor="middle" className="bio-figure-heading">Tt</text><text x="388" y="119" textAnchor="middle" className="bio-figure-heading">tt</text>
      <text x="332" y="160" textAnchor="middle" className="bio-figure-heading">Tt</text><text x="388" y="160" textAnchor="middle" className="bio-figure-heading">tt</text>
      <text x="560" y="98" textAnchor="middle" className="bio-figure-small">Expected phenotypes</text>
      <text x="560" y="132" textAnchor="middle" className="bio-figure-heading">1 dominant : 1 recessive</text>
      <text x="560" y="164" textAnchor="middle" className="bio-figure-small">if T is dominant to t</text>
    </>,
  },
  "variation-and-natural-selection": {
    title: "Natural selection across generations",
    caption: "An environmental pressure changes which inherited variations are more likely to survive and reproduce. The population changes over generations; individuals do not evolve during their lifetime.",
    label: "Natural selection flow diagram from inherited variation through environmental pressure and reproduction to population change",
    children: <>
      <Node x={20} y={60} width={165} label="Inherited variation" fill={palette.blue} />
      <Node x={220} y={60} width={165} label="Environmental pressure" fill={palette.amber} />
      <Node x={420} y={60} width={165} label="Some leave more offspring" fill={palette.teal} />
      <Node x={620} y={60} width={165} label="Population shifts" />
      <Arrow x1={185} y1={89} x2={215} y2={89} />
      <Arrow x1={385} y1={89} x2={415} y2={89} />
      <Arrow x1={585} y1={89} x2={615} y2={89} />
      <text x="400" y="170" textAnchor="middle" className="bio-figure-small">Example: during drought, plants with inherited deeper roots may reach water more successfully.</text>
    </>,
  },
  "species-and-biotechnology": {
    title: "How a selected gene can be used in genetic engineering",
    caption: "This simplified model shows the idea of transferring a selected gene. Real methods vary, and outcomes and environmental effects need evidence-based assessment.",
    label: "Simplified genetic engineering diagram showing a selected gene inserted into a vector and transferred to a target cell",
    children: <>
      <Node x={20} y={65} width={165} label="Donor DNA" fill={palette.blue} />
      <Node x={225} y={65} width={165} label="Selected gene" fill={palette.teal} />
      <Node x={430} y={65} width={165} label="Vector carries gene" fill={palette.amber} />
      <Node x={635} y={65} width={165} label="Target cell expresses trait" />
      <Arrow x1={185} y1={94} x2={220} y2={94} />
      <Arrow x1={390} y1={94} x2={425} y2={94} />
      <Arrow x1={595} y1={94} x2={630} y2={94} />
      <text x="400" y="170" textAnchor="middle" className="bio-figure-small">A simplified teaching sequence; it does not represent every laboratory method.</text>
    </>,
  },
};

export default function BiologyStudyFigures({ topicId }) {
  const slug = String(topicId || "").replace(/^bio-/, "");
  const figure = figures[slug];
  if (!figure) return null;
  return <figure className="spark-biology-study-figure">
    <div className="spark-biology-study-figure-title">{figure.title}</div>
    <svg viewBox="0 0 820 280" role="img" aria-label={figure.label}>
      <defs><marker id="bio-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#16827a" /></marker></defs>
      {figure.children}
    </svg>
    <figcaption>{figure.caption}</figcaption>
  </figure>;
}
