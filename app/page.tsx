import Image from "next/image";
import Link from "next/link";
import { AskButton } from "@/components/ask-button";
import { LaneChangeFigure } from "@/components/figures/lane-change-figure";
import { HeadsForest, ModelScores } from "@/components/figures/static-figures";
import { StoryFigure } from "@/components/figures/story-figure";
import { MediaButton } from "@/components/media-button";
import { RagWalkthrough } from "@/components/rag-walkthrough";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const hardware = ["industrial-machine-monitoring", "atm-room-monitoring-ir-ac-control", "agv", "smart-fish-habitat"];
const hardwareNames: Record<string, string> = {
  "industrial-machine-monitoring": "Machine monitor over 4G, Sri Lanka Telecom",
  "atm-room-monitoring-ir-ac-control": "ATM room climate control, Sri Lanka Telecom",
  agv: "Line-following factory vehicle, Variosystems",
  "smart-fish-habitat": "Aquarium that feeds itself and counts its fish"
};

export default function HomePage() {
  return (
    <>
      <section className="hero wrap">
        <div>
          <h1>Dinupa Devinda builds machine learning for cameras, microphones, motion sensors and text.</h1>
          <p className="lead">
            I’m a trainee software engineer (AI/ML) at Scicom, working on document OCR and face identification.
            For my final-year project I trained the models for a Raspberry Pi that notices risky driving.
          </p>
          <div className="actions">
            <Link className="button" href="#work">See the work</Link>
            <a className="button button-quiet hero-cv" href={profile.links.cv} download>Download CV</a>
          </div>
        </div>
        <div className="hero-portrait">
          <Image src={profile.portrait} alt="Dinupa Devinda" width={1254} height={1254} priority />
        </div>
      </section>

      <div className="wrap"><LaneChangeFigure /></div>

      <section id="work" className="wrap work">
        <h2 className="section-title">Four projects, with the results left in</h2>

        <article className="work-item">
          <div className="work-text">
            <h3><Link href="/projects/vehicular-black-box/">Vehicular Black Box</Link></h3>
            <p>
              A box on the dashboard that watches, listens to and feels how a car is driven, then reports risky
              events to a web dashboard. We were a team of three. I built the models and got them running on
              the Raspberry Pi.
            </p>
            <p className="tools">PyTorch, TensorFlow Lite, ONNX, NCNN, XGBoost</p>
            <Link className="more" href="/projects/vehicular-black-box/">Read the case study</Link>
            <MediaButton title="Vehicular Black Box" media={{ type: "video", src: "/data/projects/FYP-h264.mp4", alt: "Vehicular Black Box demo video", poster: "/data/projects/black-box-device.jpg" }} />
          </div>
          <ModelScores />
        </article>

        <article className="work-item">
          <div className="work-text">
            <h3><Link href="/projects/tinystories-gpt-story-generator/">A small GPT, written by hand</Link></h3>
            <p>
              I wrote the transformer in PyTorch, trained it on children’s stories, and served it from AWS. It
              has 38.3 million parameters and learned English one character at a time.
            </p>
            <p className="tools">PyTorch, FastAPI, Docker, AWS EC2 and S3</p>
            <Link className="more" href="/projects/tinystories-gpt-story-generator/">Read the case study</Link>
          </div>
          <StoryFigure />
        </article>

        <article className="work-item">
          <div className="work-text">
            <h3><Link href="/projects/transformer-scope/">TransformerScope</Link></h3>
            <p>
              A workbench for opening up GPT-2 and testing which parts do what. I thought I had found the
              attention head that knows capital cities. Then I ran a stricter test, and it failed.
            </p>
            <p className="tools">PyTorch, Transformers, bootstrap statistics</p>
            <Link className="more" href="/projects/transformer-scope/">Read the case study</Link>
          </div>
          <HeadsForest />
        </article>

        <article className="work-item">
          <div className="work-text">
            <h3><Link href="/projects/ai-portfolio-assistant-rag/">The assistant on this site</Link></h3>
            <p>
              It looks up my project notes, answers only from what it finds, and links its sources. Step
              through a saved search here, or ask it something yourself.
            </p>
            <p className="tools">Gemini, Cloudflare Workers, Vectorize, TypeScript</p>
            <Link className="more" href="/projects/ai-portfolio-assistant-rag/">Read the case study</Link>
            <AskButton>Ask the assistant</AskButton>
          </div>
          <div className="sheet"><RagWalkthrough /></div>
        </article>
      </section>

      <section className="wrap hardware">
        <div className="title-row">
          <h2 className="section-title">Things I’ve wired up</h2>
          <Link className="more" href="/projects/">All {projects.length} projects</Link>
        </div>
        <ul>
          {hardware.map((slug) => {
            const project = projects.find((item) => item.slug === slug);
            return project?.media ? (
              <li key={slug}><MediaButton media={project.media} title={project.title} /><p>{hardwareNames[slug]}</p></li>
            ) : null;
          })}
        </ul>
      </section>

      <section className="wrap">
        <div className="title-row">
          <h2 className="section-title">Where I’ve worked</h2>
          <Link className="more" href="/experience/">Full experience</Link>
        </div>
        <ol className="job-list">
          {experience.map((job) => (
            <li key={job.organization}><p>{job.period}</p><h3>{job.organization}</h3><p>{job.role}</p></li>
          ))}
        </ol>
      </section>

      <section className="wrap closing">
        <h2>Working on something similar? I’d like to hear about it.</h2>
        <div className="actions">
          <a className="button" href={profile.links.email}>Email me</a>
          <a className="button button-quiet" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </section>
    </>
  );
}
