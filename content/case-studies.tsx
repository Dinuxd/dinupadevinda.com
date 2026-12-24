import Image from "next/image";
import type { ReactNode } from "react";
import { AskButton } from "@/components/ask-button";
import { LaneChangeFigure } from "@/components/figures/lane-change-figure";
import { HeadsForest, LogitLens, ModelScores } from "@/components/figures/static-figures";
import { StoryFigure } from "@/components/figures/story-figure";
import { MediaButton } from "@/components/media-button";
import { RagWalkthrough } from "@/components/rag-walkthrough";

export type CaseStudy = {
  slug: string;
  title: string;
  lead: string;
  /** The number shown large at the top, and what it counts. */
  key: [string, string];
  facts: [string, string][];
  links: [string, string][];
  body: ReactNode;
};

const github = "https://github.com/Dinuxd";

export const caseStudies: CaseStudy[] = [
  {
    slug: "vehicular-black-box",
    title: "Vehicular Black Box",
    lead: "A Raspberry Pi in a car that watches, listens and feels for risky driving, then reports it to a web dashboard.",
    key: ["62,187", "motion samples we recorded and published"],
    facts: [
      ["When", "November 2025 to May 2026"],
      ["Team", "Three people, final-year engineering project"],
      ["My part", "Machine learning models, module testing, Raspberry Pi model packages"],
      ["Built with", "PyTorch, TensorFlow, ONNX, NCNN, XGBoost, Raspberry Pi 4B"]
    ],
    links: [
      ["Code", `${github}/vehicular-black-box-violation-detector`],
      ["Dataset on Zenodo", "https://zenodo.org/records/20807506"],
      ["Dataset on Kaggle", "https://www.kaggle.com/datasets/dinupadevinda/byd-atto-bmi160-imu-driving-events"]
    ],
    body: (
      <>
        <div className="case-pair">
          <MediaButton title="Vehicular Black Box" media={{ type: "video", src: "/data/projects/FYP-h264.mp4", alt: "Vehicular Black Box demo video", poster: "/data/projects/black-box-device.jpg" }} />
          <figure>
            <Image src="/data/projects/black-box-traffic-light.jpg" alt="Road camera view with two green traffic lights outlined and labelled by the detector" width={805} height={650} />
            <figcaption>The road camera picking out green lights, from our demo video.</figcaption>
          </figure>
        </div>

        <h2>What it does</h2>
        <p>
          The box reads two cameras, a microphone, a motion sensor and GPS. Detection runs on the device in the
          car. Events such as harsh braking, horn abuse, a drowsy driver or a possible crash are scored and sent
          over 4G to the dashboard.
        </p>
        <p>
          Marlon K.V.A. built the backend, dashboard and 4G link, and integrated the parts. W.M.H.D.B. Wijekoon
          built the circuit boards, power and enclosure. I trained the models and prepared them for the Pi.
        </p>

        <h2>Making the models small enough</h2>
        <p>
          PyTorch and TensorFlow are heavy on a Raspberry Pi 4B, so I trained with them and ran something lighter:
          TensorFlow Lite for horns and harsh braking, ONNX and NCNN for the road camera, and XGBoost for lane
          changes and aggressive driving.
        </p>
        <ModelScores />

        <h2>Recording our own data</h2>
        <p>
          I couldn’t rely on someone else’s car behaving like ours, so I recorded ten sessions in a BYD Atto on Sri
          Lankan roads, marking events with a push button. All 62,187 samples are public.
        </p>
        <LaneChangeFigure />

        <h2>Where it falls short</h2>
        <ul>
          <li>The road-sign model misses about half the signs. It is very good at ignoring signs it wasn’t trained on.</li>
          <li>The released lane-change model was tuned to miss almost nothing, and raises many false alarms as a result. In cross-validation on unseen drives, its average window-level recall fell from 0.98 to 0.72.</li>
          <li>The motion-based crash score is nearly perfect because its dataset is small and clean, with one crash segment. I wouldn’t trust it on a real crash yet.</li>
          <li>Road testing was limited. This is a student prototype, not a safety product.</li>
        </ul>
      </>
    )
  },
  {
    slug: "tinystories-gpt-story-generator",
    title: "A small GPT, written by hand",
    lead: "I wrote a transformer in PyTorch to understand how one works, trained it on short stories, and put it online.",
    key: ["38.3M", "parameters, trained from scratch"],
    facts: [
      ["When", "August 2026"],
      ["Size", "38.3 million parameters, 12 layers, 8 heads"],
      ["Reads", "One character at a time, 512 at once"],
      ["Built with", "PyTorch, FastAPI, Docker, AWS EC2, S3, SageMaker, Cloudflare Workers"]
    ],
    links: [["Code", `${github}/GPT_build`], ["TinyStories dataset", "https://huggingface.co/datasets/roneneldan/TinyStories"]],
    body: (
      <>
        <StoryFigure />
        <h2>What’s inside</h2>
        <p>
          Everything in the model is written out: embeddings, masked self-attention, feed-forward layers, residual
          connections, layer normalisation and the sampling loop. There is no tokeniser library. The vocabulary is
          243 characters, so the model has to learn spelling before it can learn stories.
        </p>
        <h2>Getting it online</h2>
        <p>
          The checkpoint sat in S3. A Docker container on EC2 loaded it and answered requests through FastAPI, on a
          CPU. A Cloudflare Worker stood in front to keep the API key off the page. I capped stories at 160 characters
          to keep cost and waiting time down. The live demo is paused; the stories above were saved from the
          trained model.
        </p>
        <h2>What it can’t do</h2>
        <ul>
          <li>It writes good sentences and loses the plot. A bird becomes a bug halfway through.</li>
          <li>On the two safer settings, all six stories I sampled opened with a little girl named Lily.</li>
          <li>Pushed to be more surprising, it stops making sense within a few sentences.</li>
        </ul>
      </>
    )
  },
  {
    slug: "transformer-scope",
    title: "TransformerScope",
    lead: "A local workbench for looking inside GPT-2 small, and an experiment that didn’t confirm what I hoped.",
    key: ["0 of 10", "attention heads passed the stricter test"],
    facts: [
      ["When", "August 2026"],
      ["Model", "GPT-2 small: 12 layers, 144 attention heads"],
      ["Tests", "31 passing in the public release"],
      ["Built with", "Python, PyTorch, Hugging Face Transformers"]
    ],
    links: [["Code", `${github}/transformer-scope`], ["Method", `${github}/transformer-scope/blob/HEAD/docs/METHODOLOGY.md`]],
    body: (
      <>
        <h2>Reading the model’s mind, layer by layer</h2>
        <p>
          The workbench can stop GPT-2 after any layer and ask what it would say next, show what each attention head
          looks at, and switch parts off to see what breaks.
        </p>
        <LogitLens />
        <h2>The head that knew capital cities</h2>
        <p>
          Switching off one head cut the chance of “Paris” by more than 99%. That looked like a discovery. It wasn’t:
          the same change damaged unrelated facts too. Setting a head to zero pushes the model somewhere it has never
          been. Replacing the head with its average output, a gentler test, reversed the effect.
        </p>
        <p>
          Another head, L11H2, passed that gentler test on my validation prompts. So I fixed a list of ten
          candidates, wrote 24 new cases, and corrected for testing ten things at once.
        </p>
        <HeadsForest />
        <h2>What I concluded</h2>
        <p>
          Some heads clearly change factual answers. I would not call any of them “the capital head” on this
          evidence. The failed results are in the repository next to the attractive ones.
        </p>
        <h2>Limits</h2>
        <ul>
          <li>GPT-2 small is an old, small model. None of this transfers automatically to modern ones.</li>
          <li>Attention shows where a head looks, not whether looking there mattered.</li>
          <li>It runs on your own machine, for one person. It isn’t a hosted service.</li>
        </ul>
      </>
    )
  },
  {
    slug: "ai-portfolio-assistant-rag",
    title: "The assistant on this site",
    lead: "A chatbot that answers questions about my work from my own notes, and shows where each answer came from.",
    key: ["20 of 20", "test questions found the right notes"],
    facts: [
      ["When", "July 2026, still running"],
      ["Search", "By meaning and by keyword, combined"],
      ["Checked with", "20 test questions, all finding the right notes"],
      ["Built with", "Gemini, Cloudflare Workers, Vectorize, TypeScript, Docker"]
    ],
    links: [["Code", `${github}/dinupadevinda.com`]],
    body: (
      <>
        <div className="sheet"><RagWalkthrough /></div>
        <p><AskButton>Ask the assistant</AskButton></p>
        <h2>How a question gets answered</h2>
        <ol>
          <li>The question is checked for size, rate and attempts to trick the model.</li>
          <li>Two searches run: one by meaning, using Gemini embeddings, and one by keyword. Their rankings are merged.</li>
          <li>Only the best few notes go to Gemini, which must say which ones it used.</li>
          <li>The server checks that those notes exist. If it can’t verify a source, you don’t get the answer.</li>
        </ol>
        <h2>Why search twice</h2>
        <p>
          Search by meaning is good at loose questions and weak on exact names like “A7680C”. Keyword search is the
          other way round. It also keeps the assistant working if the vector database is down.
        </p>
        <h2>Limits</h2>
        <ul>
          <li>The 20-question test covers the keyword search. It doesn’t grade the wording of the final answers.</li>
          <li>It only knows what is in my notes, and is meant to say so when something is missing.</li>
        </ul>
      </>
    )
  }
];
