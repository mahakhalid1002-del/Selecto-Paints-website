import React, { useEffect, useRef, useState } from "react";

const paints = [
  { id: "wallemulsion", name: "Wall Emulsion", use: "Everyday interior walls", cover: "12–13 m² per litre" },
  { id: "weatherproof", name: "Weather Proof", use: "Exterior walls and weather", cover: "13–15 m² per litre" },
  { id: "syntheticenamel", name: "Synthetic Enamel", use: "Wood, metal, and trim", cover: "14–17 m² per litre" },
  { id: "redoxideprimer", name: "Red Oxide Primer", use: "A first coat on metal", cover: "12–18 m² per litre" },
  { id: "stainguard", name: "Stain Guard", use: "Walls that need easy cleaning", cover: "10–13 m² per litre" },
  { id: "wallfilling", name: "Wall Filling", use: "Smoothing the surface first", cover: "4–5 m² per litre" },
];

type Estimate = {
  least: string;
  most: string;
  area: number;
  coats: number;
  name: string;
};

const guidance = [
  "Measure only the area you will paint, not windows and doors.",
  "Two coats is the usual plan for a lasting colour.",
  "Rough or new walls can sit toward the higher end of the range.",
];

const PaintCalculator: React.FC = () => {
  const [paintType, setPaintType] = useState("");
  const [area, setArea] = useState("");
  const [coats, setCoats] = useState(1);
  const [result, setResult] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [deskInView, setDeskInView] = useState(false);
  const deskRef = useRef<HTMLDivElement>(null);

  const selected = paints.find((paint) => paint.id === paintType);

  useEffect(() => {
    const node = deskRef.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setDeskInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setDeskInView(true);
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    const fallback = window.setTimeout(() => setDeskInView(true), 900);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const handleCalculate = () => {
    if (!paintType || !area || !coats) {
      setEstimate(null);
      setResult("Choose a paint, then enter the area and number of coats.");
      return;
    }

    const areaNum = parseFloat(area);
    if (!areaNum || areaNum <= 0) {
      setEstimate(null);
      setResult("Enter an area greater than zero.");
      return;
    }

    const coverage: Record<string, [number, number]> = {
      stainguard: [10, 13],
      wallemulsion: [12, 13],
      weatherproof: [13, 15],
      redoxideprimer: [12, 18],
      syntheticenamel: [14, 17],
      wallfilling: [4, 5],
    };

    const values = coverage[paintType];
    if (!values) {
      setEstimate(null);
      setResult("Choose a paint from the list.");
      return;
    }

    const [low, high] = values;
    const least = (areaNum / high) * coats;
    const most = (areaNum / low) * coats;
    const leastText = least.toFixed(2);
    const mostText = most.toFixed(2);
    const finish = paints.find((paint) => paint.id === paintType);

    setEstimate({
      least: leastText,
      most: mostText,
      area: areaNum,
      coats,
      name: finish?.name ?? "",
    });
    setResult(
      `${leastText} – ${mostText} litres for ${areaNum} m² and ${coats} coat${coats > 1 ? "s" : ""}.`
    );
  };

  return (
    <section className="paint-estimate" aria-labelledby="paint-calc-title">
      <div className="container relative mx-auto px-4 md:px-8">
        <header className="paint-hero">
          <div>
            <h1 id="paint-calc-title">How much finish the surface will take.</h1>
            <p>
              Pick the finish, enter the wall area, and see how much paint to buy. The range allows for surface texture and how the coat goes on.
            </p>
          </div>
          <p className="paint-hero__note">
            Litres are the low and high of the finish’s published coverage, for the area and coats you enter.
          </p>
        </header>

        <div className="paint-stage">
          <div className="paint-estimate__slab" aria-hidden="true" />
        <div
          ref={deskRef}
          className={deskInView ? "paint-glass paint-desk is-inview" : "paint-glass paint-desk"}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleCalculate();
            }}
            noValidate
          >
            <fieldset>
              <legend className="paint-legend">Choose a finish</legend>
              <div className="paint-options">
                {paints.map((paint) => {
                  const isSelected = paintType === paint.id;
                  return (
                    <button
                      key={paint.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setPaintType(paint.id)}
                      className={isSelected ? "paint-option is-selected" : "paint-option"}
                    >
                      <span className="paint-option__in">
                        <span className="paint-option__name">{paint.name}</span>
                        <span className="paint-option__use">{paint.use}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="paint-measures">
              <p className="paint-legend">Measurements</p>
              <label className="paint-field" htmlFor="paint-area">
                <span className="paint-field__label">Area in square metres</span>
                <span className="paint-field__control">
                  <input
                    id="paint-area"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    step="any"
                    value={area}
                    onChange={(event) => setArea(event.target.value)}
                    placeholder="For example, 40"
                  />
                  <span className="paint-field__unit" aria-hidden="true">
                    m²
                  </span>
                </span>
              </label>
              <label className="paint-field" htmlFor="paint-coats">
                <span className="paint-field__label">Number of coats</span>
                <span className="paint-field__control">
                  <input
                    id="paint-coats"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step="any"
                    value={coats}
                    onChange={(event) => setCoats(Number(event.target.value))}
                  />
                  <span className="paint-field__unit" aria-hidden="true">
                    coats
                  </span>
                </span>
              </label>
              <button type="submit" className="paint-submit">
                Estimate paint
              </button>

              <div
                className={result && !estimate ? "paint-readout is-error" : "paint-readout"}
                aria-live="polite"
              >
                {estimate && result ? (
                  <div key={result} className="paint-readout__figures">
                    <p className="paint-readout__label">Estimated range</p>
                    <p className="paint-readout__range">
                      {estimate.least}
                      <span className="paint-readout__dash"> – </span>
                      {estimate.most}
                    </p>
                    <span className="paint-readout__rule" />
                    <p className="paint-readout__spec">
                      {`${estimate.name} · ${estimate.area} m² · ${estimate.coats} coat${estimate.coats > 1 ? "s" : ""}`}
                    </p>
                    <p className="paint-readout__sentence">{result}</p>
                  </div>
                ) : result ? (
                  <p role="alert" className="paint-readout__error">
                    {result}
                  </p>
                ) : (
                  <p className="paint-readout__empty">The litre range will show here.</p>
                )}
              </div>
            </div>
          </form>
        </div>

        <aside className="paint-glass paint-notes">
          <h2>What this estimate includes</h2>
          <p className="paint-notes__lead">
            {selected
              ? `${selected.name} is suited to ${selected.use.toLowerCase()}. A litre covers about ${selected.cover}.`
              : "Select a finish to see where it is used and how far a litre goes."}
          </p>
          <ul>
            {guidance.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
        </div>
      </div>
    </section>
  );
};

export default PaintCalculator;
