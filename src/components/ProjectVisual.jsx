import { motion } from 'framer-motion';
import React from 'react';
const bars = [38, 55, 47, 68, 58, 82, 72, 91, 66, 78, 96, 73];

function Metric({ label, value, detail }) {
  return <div className="metric"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>;
}

export default function ProjectVisual({ type, image, title: customTitle, compact = false }) {
  const title = customTitle || (type === 'hospital' ? 'Capacity overview' : type === 'airline' ? 'Route performance' : 'Workforce overview');
  if (image) {
    return (
      <div className={`project-visual project-visual-shot ${type} ${compact ? 'is-compact' : ''}`}>
        <img src={image} alt={`${title} dashboard screenshot`} loading={compact ? 'lazy' : 'eager'} />
      </div>
    );
  }
  return (
    <div className={`project-visual ${type} ${compact ? 'is-compact' : ''}`} aria-label={`${title} illustrative dashboard preview`}>
      <div className="visual-top"><span className="visual-dot"/><span className="visual-dot"/><span className="visual-dot"/><span className="visual-name">FIELD NOTES / DATA STUDY</span><span className="visual-period">2026</span></div>
      <div className="visual-heading"><div><small>ANALYTICS / OVERVIEW</small><h3>{title}</h3></div><span className="visual-menu">•••</span></div>
      <div className="visual-metrics">
        {type === 'hospital' ? <><Metric label="ADMISSIONS" value="—" detail="Operational measure"/><Metric label="BED CAPACITY" value="—" detail="Availability tracked"/><Metric label="STAFF ATTENDANCE" value="—" detail="DAX measure"/></> : type === 'airline' ? <><Metric label="PROFIT MARGIN" value="—" detail="Route KPI"/><Metric label="PASSENGERS" value="—" detail="Flight data"/><Metric label="LOAD FACTOR" value="—" detail="Time intelligence"/></> : <><Metric label="ATTRITION RATE" value="—" detail="Workforce KPI"/><Metric label="EMPLOYEES LEFT" value="—" detail="People analytics"/><Metric label="AVERAGE AGE" value="—" detail="Employee profile"/></>}
      </div>
      <div className="visual-chart-area">
        <div className="chart-title"><span>{type === 'hospital' ? 'Weekly service trend' : type === 'airline' ? 'Route comparison' : 'Workforce distribution'}</span><span>ILLUSTRATIVE VIEW</span></div>
        <div className="bar-chart" aria-hidden="true">{bars.map((height, i) => <motion.i key={i} initial={{height:0}} whileInView={{height:`${height}%`}} viewport={{once:true}} transition={{duration:.65,delay:i*.035,ease:[.2,.7,.2,1]}} />)}</div>
        <div className="chart-axis"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span></div>
      </div>
      <div className="visual-bottom"><span>DATA STORY / {type.toUpperCase()}</span><span>PREVIEW · NOT SOURCE DATA</span></div>
    </div>
  );
}
