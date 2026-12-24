import { transformerScopeDemo } from "@/content/transformer-scope-demo";

/* Numbers come from each module's MODEL_CARD.md or evaluation file on GitHub. */
/** Two decimals would round 0.998 up to a perfect score. */
const score = (value: number) => (value > 0.99 && value < 1 ? value.toFixed(3) : value.toFixed(2));

const models = [
  { name: "Vehicle horn", signal: "Microphone", precision: 0.998, recall: 0.999, note: "Internal test split" },
  { name: "Crash, by motion", signal: "Motion sensor", precision: 0.9, recall: 1, note: "Small dataset, one crash segment" },
  { name: "Crash, by sound", signal: "Microphone", precision: 0.868, recall: 0.792, note: "Held-out test" },
  { name: "Lane change", signal: "Motion sensor", precision: 0.507, recall: 0.981, note: "Internal validation" },
  { name: "Aggressive driving", signal: "Motion sensor", precision: 0.929, recall: 0.51, note: "Final validation" },
  { name: "Road signs", signal: "Front camera", precision: 0.783, recall: 0.481, note: "9,062 test images" }
];

export function ModelScores() {
  return (
    <figure className="sheet scores-figure">
      <div className="figure-head">
        <div>
          <h3>Six detectors, and what each one gets wrong</h3>
          <p>High precision means few false alarms. High recall means few missed events.</p>
        </div>
        <ul className="figure-key">
          <li><i className="key-precision" />Precision</li>
          <li><i className="key-recall" />Recall</li>
        </ul>
      </div>
      <ul className="scores">
        {models.map((model) => {
          const low = Math.min(model.precision, model.recall);
          const high = Math.max(model.precision, model.recall);
          return (
            <li key={model.name}>
              <div><b>{model.name}</b><span>{model.signal}. {model.note}.</span></div>
              <div className="track" aria-hidden="true">
                <i className="span" style={{ left: `${low * 100}%`, width: `${(high - low) * 100}%` }} />
                <i className="recall" style={{ left: `${model.recall * 100}%` }} />
                <i className="precision" style={{ left: `${model.precision * 100}%` }} />
              </div>
              <p><span className="sr-only">Precision </span>{score(model.precision)}<span className="sr-only">, recall </span><span aria-hidden="true"> / </span>{score(model.recall)}</p>
            </li>
          );
        })}
      </ul>
      <div className="scores-axis" aria-hidden="true"><span>0</span><span>0.5</span><span>1</span></div>
    </figure>
  );
}

/* results/final_evaluation_v1.json in the transformer-scope repository. */
const heads: [string, number, number, number][] = [
  ["L5H7", -0.3386, -0.72, 0.024], ["L3H11", -0.3186, -0.838, 0.34], ["L7H8", -0.211, -0.48, 0.055],
  ["L4H4", -0.182, -0.394, 0.013], ["L11H2", -0.1378, -0.479, 0.203], ["L6H1", -0.0997, -0.46, 0.217],
  ["L10H0", -0.0797, -0.365, 0.192], ["L4H0", -0.0668, -0.145, 0.017], ["L11H3", -0.0614, -0.272, 0.146],
  ["L5H2", -0.0441, -0.407, 0.353]
];
const FOREST_MIN = -0.9;
const FOREST_SPAN = 1.35;
const place = (value: number) => ((value - FOREST_MIN) / FOREST_SPAN) * 100;

export function HeadsForest() {
  return (
    <figure className="sheet forest-figure">
      <div className="figure-head">
        <div>
          <h3>Every interval crosses zero</h3>
          <p>
            Does switching off one attention head hurt GPT-2’s knowledge of capital cities more than its other
            facts? A real effect would sit entirely left of the line.
          </p>
        </div>
      </div>
      <ul className="forest">
        {heads.map(([head, gap, low, high]) => (
          <li key={head}>
            <b>{head}</b>
            <div className="track">
              <i className="zero" style={{ left: `${place(0)}%` }} />
              <i className="span" style={{ left: `${place(low)}%`, width: `${place(high) - place(low)}%` }} />
              <i className="point" style={{ left: `${place(gap)}%` }} />
            </div>
            <span className="sr-only">Gap {gap.toFixed(2)}, interval {low.toFixed(2)} to {high.toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <div className="forest-axis" aria-hidden="true">
        <span>Capitals hurt more</span>
        <span style={{ left: `${place(0)}%` }}>0</span>
        <span>Other facts hurt more</span>
      </div>
    </figure>
  );
}

export function LogitLens() {
  const demo = transformerScopeDemo;
  return (
    <figure className="sheet lens-figure">
      <div className="figure-head">
        <div>
          <h3>“{demo.prompt} …”</h3>
          <p>The word GPT-2 small would say if you stopped it after each layer, and how sure it is.</p>
        </div>
      </div>
      <ol className="lens">
        {demo.logitLens.map((stage) => (
          <li key={stage.stage}>
            <span>{stage.stage === 0 ? "Input" : `Layer ${stage.stage}`}</span>
            <b>{stage.token.trim()}</b>
            <span className="bar"><i style={{ width: `${stage.probability * 100}%` }} /></span>
            <span>{Math.round(stage.probability * 100)}%</span>
          </li>
        ))}
      </ol>
      <figcaption>“Paris” finishes fifth, at 3.2%. This is a small model that continues text; it doesn’t answer questions.</figcaption>
    </figure>
  );
}
