import React, { useEffect, useRef, useState } from "react";
import bucketStill from "../assets/products/pack-weather-proof.jpg";
import bucketVideo from "../assets/products/weatherproof-lid.mp4";

const paints = [
  { id: "wallemulsion", name: "Wall Emulsion", use: "Everyday interior walls", cover: "12–13 m² per litre" },
  { id: "weatherproof", name: "Weather Proof", use: "Exterior walls and weather", cover: "13–15 m² per litre" },
  { id: "syntheticenamel", name: "Synthetic Enamel", use: "Wood, metal, and trim", cover: "14–17 m² per litre" },
  { id: "redoxideprimer", name: "Red Oxide Primer", use: "A first coat on metal", cover: "12–18 m² per litre" },
  { id: "stainguard", name: "Stain Guard", use: "Walls that need easy cleaning", cover: "10–13 m² per litre" },
  { id: "wallfilling", name: "Wall Filling", use: "Smoothing the surface first", cover: "4–5 m² per litre" },
];

const coverage: Record<string, [number, number]> = {
  stainguard: [10, 13],
  wallemulsion: [12, 13],
  weatherproof: [13, 15],
  redoxideprimer: [12, 18],
  syntheticenamel: [14, 17],
  wallfilling: [4, 5],
};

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

const years = ["2022", "2023", "2024", "2025", "2026"];

const growth = [
  { name: "Higher Quality", tone: "bg-blue-800", values: [42, 55, 68, 80, 92] },
  { name: "More Products", tone: "bg-blue-600", values: [28, 40, 52, 66, 78] },
  { name: "Growing Client Demand", tone: "bg-blue-300", values: [34, 46, 60, 74, 88] },
];

function useInView(threshold = 0.35) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, seen };
}

function readEstimate(paintType: string, area: string, coats: string): { error: string | null; estimate: Estimate | null; result: string | null } {
  if (!paintType || !area.trim() || !coats.trim()) {
    return { error: "Choose a paint, then enter the area and number of coats.", estimate: null, result: "Choose a paint, then enter the area and number of coats." };
  }

  const areaNum = parseFloat(area);
  if (!areaNum || areaNum <= 0) {
    return { error: "Enter an area greater than zero.", estimate: null, result: "Enter an area greater than zero." };
  }

  const coatsNum = parseFloat(coats);
  if (!coatsNum || coatsNum <= 0) {
    return { error: "Enter at least one coat.", estimate: null, result: "Enter at least one coat." };
  }

  const values = coverage[paintType];
  if (!values) {
    return { error: "Choose a paint from the list.", estimate: null, result: "Choose a paint from the list." };
  }

  const [low, high] = values;
  const least = (areaNum / high) * coatsNum;
  const most = (areaNum / low) * coatsNum;
  const leastText = least.toFixed(2);
  const mostText = most.toFixed(2);
  const finish = paints.find((paint) => paint.id === paintType);
  const result = `${leastText} – ${mostText} litres for ${areaNum} m² and ${coatsNum} coat${coatsNum > 1 ? "s" : ""}.`;

  return {
    error: null,
    estimate: { least: leastText, most: mostText, area: areaNum, coats: coatsNum, name: finish?.name ?? "" },
    result,
  };
}

const Bucket: React.FC<{ reduced: boolean }> = ({ reduced }) => {
  if (reduced) {
    return (
      <img
        src={bucketStill}
        alt="Selecto Premium Weather Proof paint bucket"
        className="bucket-blend h-auto w-full"
      />
    );
  }

  return (
    <video
      className="bucket-blend h-auto w-full"
      autoPlay
      muted
      loop
      playsInline
      poster={bucketStill}
      aria-label="Selecto Premium Weather Proof bucket, lid opening and closing as it turns"
    >
      <source src={bucketVideo} type="video/mp4" />
    </video>
  );
};

const PaintCalculator: React.FC = () => {
  const [paintType, setPaintType] = useState("");
  const [area, setArea] = useState("");
  const [coats, setCoats] = useState("1");
  const [result, setResult] = useState<string | null>(null);
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [reduced, setReduced] = useState(false);
  const chart = useInView(0.4);

  const selected = paints.find((paint) => paint.id === paintType);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!touched) return;
    const next = readEstimate(paintType, area, coats);
    setError(next.error);
    setEstimate(next.estimate);
    setResult(next.result);
  }, [touched, paintType, area, coats]);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-gray-50">
      <section className="relative pt-28 pb-12" aria-labelledby="paint-calc-title">
        <div className="container mx-auto max-w-5xl px-4 md:px-8">
          <div className="relative">
            <div className="pointer-events-none mx-auto mb-2 w-40 sm:w-44 xl:absolute xl:-top-4 xl:right-0 xl:mb-0 xl:w-36">
              <Bucket reduced={reduced} />
            </div>
            <div className="mx-auto max-w-2xl text-center">
              <h1 id="paint-calc-title" className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
                How much finish{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  the surface will take.
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-gray-700 md:text-lg">
                Pick the finish, enter the wall area, and see how much paint to buy. The range allows for surface texture and how the coat goes on.
              </p>
            </div>
          </div>

          <form
            className="mx-auto mt-10 max-w-5xl rounded-xl border border-white/80 bg-white/75 p-5 shadow-md backdrop-blur-md md:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              setTouched(true);
            }}
            noValidate
          >
            <fieldset>
              <legend className="mb-4 text-center text-lg font-semibold text-gray-900">Choose a finish</legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {paints.map((paint) => {
                  const isSelected = paintType === paint.id;
                  return (
                    <button
                      key={paint.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setPaintType(paint.id)}
                      className={`min-h-[4.5rem] rounded-xl border px-4 py-3 text-left shadow-sm transition-colors duration-300 active:scale-[0.97] ${
                        isSelected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-gray-200 bg-white text-gray-900 hover:border-blue-300 hover:bg-blue-50"
                      }`}
                    >
                      <span className="block text-sm font-semibold">{paint.name}</span>
                      <span className={`mt-1 block text-xs ${isSelected ? "text-blue-100" : "text-gray-600"}`}>{paint.use}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-gray-700" htmlFor="paint-area">
                Area in square metres
                <span className="relative mt-1 block">
                  <input
                    id="paint-area"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="any"
                    value={area}
                    aria-invalid={error === "Enter an area greater than zero."}
                    onChange={(event) => setArea(event.target.value)}
                    placeholder="For example, 40"
                    className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 pr-12 text-base text-gray-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500" aria-hidden="true">
                    m²
                  </span>
                </span>
              </label>
              <label className="block text-sm font-medium text-gray-700" htmlFor="paint-coats">
                Number of coats
                <span className="relative mt-1 block">
                  <input
                    id="paint-coats"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    step="any"
                    value={coats}
                    aria-invalid={error === "Enter at least one coat."}
                    onChange={(event) => setCoats(event.target.value)}
                    className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 pr-16 text-base text-gray-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500" aria-hidden="true">
                    coats
                  </span>
                </span>
              </label>
            </div>

            <div className="mt-6 text-center">
              <button
                type="submit"
                className="rounded-md bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-colors duration-300 hover:bg-blue-700 hover:shadow-lg active:scale-[0.97]"
              >
                Estimate paint
              </button>
            </div>

            <div className="mx-auto mt-6 max-w-xl text-center" aria-live="polite">
              {estimate && result ? (
                <div key={result}>
                  <p className="text-sm font-semibold text-gray-900">Estimated range</p>
                  <p className="mt-1 text-4xl font-bold tracking-tight text-blue-800 md:text-5xl">
                    {estimate.least} – {estimate.most}
                  </p>
                  <p className="mt-2 text-sm font-medium text-gray-900">
                    {estimate.name} · {estimate.area} m² · {estimate.coats} coat{estimate.coats > 1 ? "s" : ""}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{result}</p>
                </div>
              ) : result ? (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {result}
                </p>
              ) : (
                <p className="text-sm text-gray-600">The litre range will show here.</p>
              )}
            </div>
          </form>

          <aside className="mx-auto mt-8 max-w-5xl rounded-xl border border-white/80 bg-white/80 p-5 text-center shadow-md backdrop-blur-md md:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">What this estimate includes</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-700">
              {selected
                ? `${selected.name} is suited to ${selected.use.toLowerCase()}. A litre covers about ${selected.cover}.`
                : "Select a finish to see where it is used and how far a litre goes."}
            </p>
            <ul className="mt-6 grid gap-3 text-left text-sm text-gray-600 md:grid-cols-3">
              {guidance.map((item) => (
                <li key={item} className="rounded-xl bg-gray-50 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-gray-50 py-12 md:py-14" aria-labelledby="growth-title">
        <div className="container mx-auto max-w-5xl px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="growth-title" className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
              Where the range is heading
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
              Illustrative demo. These bars are sample indexes for Higher Quality, More Products, and Growing Client Demand. They are not Selecto sales, quality, or client records.
            </p>
          </div>

          <figure
            ref={chart.ref}
            className={chart.seen ? "growth-chart is-inview mx-auto mt-8 max-w-3xl rounded-xl bg-white p-5 shadow-md md:p-8" : "growth-chart mx-auto mt-8 max-w-3xl rounded-xl bg-white p-5 shadow-md md:p-8"}
          >
            <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-gray-700">
              {growth.map((series) => (
                <span key={series.name} className="inline-flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-sm ${series.tone}`} aria-hidden="true" />
                  {series.name}
                </span>
              ))}
            </div>
            <div className="mt-6 flex h-56 items-end justify-between gap-2 sm:gap-4" aria-hidden="true">
              {years.map((year, yearIndex) => (
                <div key={year} className="flex min-w-0 flex-1 flex-col items-center">
                  <div className="flex h-44 w-full items-end justify-center gap-1">
                    {growth.map((series, seriesIndex) => (
                      <span
                        key={series.name}
                        className={`growth-bar w-2 rounded-t-md sm:w-3.5 ${series.tone}`}
                        style={{
                          ["--scale" as string]: series.values[yearIndex] / 100,
                          transitionDelay: reduced ? "0ms" : `${yearIndex * 70 + seriesIndex * 35}ms`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="mt-2 text-xs text-gray-500">{year}</span>
                </div>
              ))}
            </div>
            <figcaption className="sr-only">
              Sample index by year.{" "}
              {years
                .map(
                  (year, index) =>
                    `${year}: Higher Quality ${growth[0].values[index]}, More Products ${growth[1].values[index]}, Growing Client Demand ${growth[2].values[index]}`
                )
                .join(". ")}
              .
            </figcaption>
            <table className="mt-6 w-full text-left text-xs text-gray-600">
              <caption className="mb-2 text-center text-xs text-gray-500">Sample index, not company records</caption>
              <thead>
                <tr>
                  <th className="py-1 font-medium text-gray-700">Year</th>
                  {growth.map((series) => (
                    <th key={series.name} className="py-1 font-medium text-gray-700">
                      {series.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {years.map((year, index) => (
                  <tr key={year} className="border-t border-gray-100">
                    <th className="py-1 font-medium text-gray-700">{year}</th>
                    {growth.map((series) => (
                      <td key={series.name} className="py-1">
                        {series.values[index]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </div>
      </section>
    </div>
  );
};

export default PaintCalculator;
