"use client";

import { useId, useState, type PointerEvent } from "react";
import data from "@/content/figures/tinystories.json";

/* Text and probabilities were saved from the trained checkpoint (seed 42, top-k 40). */

type StoryChar = [string, number, [string, number][]];
type Story = { temperature: number; prompt: string; chars: StoryChar[] };

const stories = data.stories as unknown as Story[];
const labels = ["Careful", "Balanced", "Wild"];
const name = (char: string) => (char === " " ? "space" : char === "\n" ? "new line" : char);

export function StoryFigure({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const [storyIndex, setStoryIndex] = useState(1);
  const [position, setPosition] = useState(120);
  const sliderId = useId();
  const story = stories[storyIndex];
  const current = Math.min(position, story.chars.length - 1);
  const [char, , options] = story.chars[current];
  const before = (story.prompt + story.chars.slice(0, current).map((item) => item[0]).join("")).slice(-18).replace(/\n/g, " ");

  function pick(event: PointerEvent<HTMLParagraphElement>) {
    const index = (event.target as HTMLElement).dataset.i;
    if (index !== undefined) setPosition(Number(index));
  }

  return (
    <figure className="sheet story-figure">
      <div className="figure-head">
        <div>
          <Heading>Where the model hesitates</Heading>
          <p>
            It writes one character at a time. Darker shading means it was less sure. It gives the first letter
            of a word {Math.round(data.firstLetter * 100)}% on average, and the letters after it {Math.round(data.laterLetters * 100)}%.
          </p>
        </div>
        <div className="segmented" role="group" aria-label="Sampling temperature">
          {stories.map((item, index) => (
            <button key={item.temperature} type="button" aria-pressed={index === storyIndex} onClick={() => setStoryIndex(index)}>
              {labels[index]} <span>{item.temperature}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="story-text" onPointerOver={pick} onPointerDown={pick}>
        <span className="story-prompt">{story.prompt}</span>
        {story.chars.map(([value, probability], index) => (
          <span key={index} data-i={index} data-on={index === current || undefined}
            style={{ backgroundColor: `color-mix(in srgb, var(--heat) ${Math.round(Math.pow(1 - probability, 1.15) * 95)}%, transparent)` }}>{value}</span>
        ))}
      </p>

      <div className="story-inspect">
        <div>
          <label htmlFor={sliderId}>Step through the story</label>
          <input id={sliderId} type="range" min={0} max={story.chars.length - 1} value={current}
            aria-valuetext={`Character ${current + 1}: ${name(char)}`} onChange={(event) => setPosition(Number(event.target.value))} />
          <p>After “{before}” it wrote <b>{name(char)}</b></p>
        </div>
        <ol aria-label="The model's top three choices here">
          {options.map(([option, probability]) => (
            <li key={option} data-chosen={option === char || undefined}>
              <span>{name(option)}</span>
              <span className="bar"><i style={{ width: `${probability * 100}%` }} /></span>
              <span>{Math.round(probability * 100)}%</span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
