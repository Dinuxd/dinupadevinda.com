"use client";

import { useEffect, useId, useMemo, useRef, useState, type PointerEvent } from "react";
import drives from "@/content/figures/lane-change.json";

/*
 * Real output, not an illustration. Each drive was scored by the lane-change
 * pipeline retrained with that drive left out. See README, "Homepage figures".
 */

type Drive = {
  file: string;
  seconds: number;
  /** Filtered rotation around the vertical axis, 5 Hz, scaled to -100..100. */
  yaw: number[];
  /** Time of the first score. Scores follow every 0.25 s. */
  scoreAt: number;
  score: number[];
  /** [start, end, side]: +1 is a left lane change, -1 a right one. */
  events: number[][];
};

const SCORE_STEP = 0.25;
const JOIN_GAP = 1;
const HALF_WINDOW = 1.75;
const YAW = { top: 24, height: 132 };
const CONF = { top: 184, height: 116 };
const TICKS_Y = 318;
const HEIGHT = 362;
const TICK_VALUES = [0.01, 0.1, 0.5, 0.9, 0.99];

const logit = (p: number) => {
  const clipped = Math.min(0.997, Math.max(0.003, p));
  return Math.log(clipped / (1 - clipped));
};
const LIMIT = logit(0.997);
const confidenceY = (p: number) => CONF.top + CONF.height * (0.5 - logit(p) / (2 * LIMIT));
const asPercent = (p: number) => (p < 0.1 ? `${Number((p * 100).toFixed(1))}%` : `${Math.round(p * 100)}%`);

function findAlarms(drive: Drive, threshold: number) {
  const alarms: { start: number; end: number; hit: boolean }[] = [];
  drive.score.forEach((value, index) => {
    if (value < threshold) return;
    const time = drive.scoreAt + index * SCORE_STEP;
    const last = alarms[alarms.length - 1];
    if (last && time - last.end <= JOIN_GAP) last.end = time;
    else alarms.push({ start: time, end: time, hit: false });
  });
  let caught = 0;
  for (const [start, end] of drive.events) {
    const matches = alarms.filter((a) => a.end >= start - HALF_WINDOW && a.start <= end + HALF_WINDOW);
    if (matches.length) caught += 1;
    matches.forEach((a) => { a.hit = true; });
  }
  return { alarms, caught, falseAlarms: alarms.filter((a) => !a.hit).length };
}

export function LaneChangeFigure() {
  const [driveIndex, setDriveIndex] = useState(0);
  const [level, setLevel] = useState(logit(0.05));
  const [width, setWidth] = useState(1120);
  const frame = useRef<HTMLDivElement>(null);
  const sliderId = useId();
  const drive = (drives as Drive[])[driveIndex];
  const threshold = 1 / (1 + Math.exp(-level));

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const x = (seconds: number) => (seconds / drive.seconds) * width;

  const paths = useMemo(() => {
    const px = (seconds: number) => ((seconds / drive.seconds) * width).toFixed(1);
    const mid = YAW.top + YAW.height / 2;
    const yaw = drive.yaw.map((v, i) => `${i ? "L" : "M"}${px(i / 5)} ${(mid - (v / 100) * (YAW.height / 2 - 4)).toFixed(1)}`).join("");
    const base = CONF.top + CONF.height;
    const line = drive.score.map((v, i) => `L${px(drive.scoreAt + i * SCORE_STEP)} ${confidenceY(v).toFixed(1)}`).join("");
    const end = drive.scoreAt + (drive.score.length - 1) * SCORE_STEP;
    return { yaw, confidence: `M${px(drive.scoreAt)} ${base}${line}L${px(end)} ${base}Z` };
  }, [drive, width]);

  const { alarms, caught, falseAlarms } = useMemo(() => findAlarms(drive, threshold), [drive, threshold]);
  const thresholdY = confidenceY(threshold);
  const centres = drive.events.map(([start, end]) => ((start + end) / 2 / drive.seconds) * width);
  const showSides = centres.every((centre, index) => index === 0 || centre - centres[index - 1] > 32);
  const minuteMarks = Array.from({ length: Math.floor(drive.seconds / 60) + 1 }, (_, i) => i);

  function dragThreshold(event: PointerEvent<SVGRectElement>) {
    // Touch keeps scrolling the page; the slider below does the same job there.
    if (event.pointerType !== "mouse" || event.buttons !== 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
    setLevel((0.5 - ratio) * 2 * LIMIT);
  }

  return (
    <figure className="sheet lane-figure">
      <div className="figure-head">
        <div>
          <h2>Can it spot a lane change on a drive it has never seen?</h2>
          <p>
            Motion-sensor data I recorded in a car near Malabe, Sri Lanka. For each drive, the detector was
            trained only on the others.
          </p>
        </div>
        <div className="segmented" role="group" aria-label="Choose a drive">
          {(drives as Drive[]).map((item, index) => (
            <button key={item.file} type="button" aria-pressed={index === driveIndex} onClick={() => setDriveIndex(index)}>
              {Math.floor(item.seconds / 60)} min {Math.round(item.seconds % 60)} s
            </button>
          ))}
        </div>
      </div>

      <div className="lane-result" aria-live="polite">
        <p><strong>{caught} of {drive.events.length}</strong> lane changes caught</p>
        <p className={falseAlarms ? "is-alarm" : ""}>
          <strong>{falseAlarms}</strong> false {falseAlarms === 1 ? "alarm" : "alarms"}
        </p>
      </div>

      <div ref={frame} className="lane-plot">
        <svg key={drive.file} viewBox={`0 0 ${width} ${HEIGHT}`} width="100%" height={HEIGHT} role="img"
          aria-label={`Sensor trace of a ${Math.round(drive.seconds)} second drive with ${drive.events.length} marked lane changes. At the current alarm level the detector catches ${caught} and raises ${falseAlarms} false alarms.`}>
          {drive.events.map(([start, end, side]) => (
            <g key={start}>
              <rect className="lane-event" x={x(start)} y={YAW.top} width={Math.max(3, x(end) - x(start))} height={CONF.top + CONF.height - YAW.top} />
              {showSides ? <text className="lane-side" x={(x(start) + x(end)) / 2} y={YAW.top - 8} textAnchor="middle">{side > 0 ? "left" : "right"}</text> : null}
            </g>
          ))}
          <path className="lane-yaw" d={paths.yaw} />
          <path className="lane-confidence" d={paths.confidence} />
          {TICK_VALUES.map((value) => (
            <g key={value}>
              <line className="lane-grid" x1={0} x2={width} y1={confidenceY(value)} y2={confidenceY(value)} />
              <text className="lane-tick" x={width - 2} y={confidenceY(value) - 3} textAnchor="end">{value * 100}%</text>
            </g>
          ))}
          <text className="lane-label" x={2} y={YAW.top + 12}>Turning rate from the sensor</text>
          <text className="lane-label" x={2} y={CONF.top + 12}>Model confidence</text>
          <line className="lane-threshold" x1={0} x2={width} y1={thresholdY} y2={thresholdY} />
          <rect className="lane-drag" x={0} y={CONF.top} width={width} height={CONF.height} onPointerDown={dragThreshold} onPointerMove={dragThreshold} />
          {alarms.map((alarm) => {
            const left = x(alarm.start);
            const right = Math.max(left + 3, x(alarm.end));
            if (alarm.hit) return <rect key={alarm.start} className="lane-hit" x={left} y={TICKS_Y} width={right - left} height={10} />;
            const mid = (left + right) / 2;
            return <path key={alarm.start} className="lane-miss" d={`M${mid - 5} ${TICKS_Y}l10 10m0-10l-10 10`} />;
          })}
          {minuteMarks.map((minute) => (
            <text key={minute} className="lane-tick" x={x(minute * 60)} y={HEIGHT - 6} textAnchor={minute ? "middle" : "start"}>{minute ? `${minute} min` : "0"}</text>
          ))}
        </svg>
      </div>

      <div className="lane-controls">
        <label htmlFor={sliderId}>
          Raise an alarm above <output>{asPercent(threshold)}</output> confidence
        </label>
        <input id={sliderId} type="range" min={-5} max={5} step={0.05} value={level}
          aria-valuetext={`${asPercent(threshold)} confidence`} onChange={(event) => setLevel(Number(event.target.value))} />
        <ul className="figure-key">
          <li><i className="key-event" />Lane change marked in the car</li>
          <li><i className="key-hit" />Correct alarm</li>
          <li><i className="key-miss" aria-hidden="true">×</i>False alarm</li>
        </ul>
      </div>
    </figure>
  );
}
