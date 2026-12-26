import Image from "next/image";
import Link from "next/link";
import { AskButton } from "@/components/ask-button";
import { HeroTrace } from "@/components/figures/hero-trace";
import { LaneChangeFigure } from "@/components/figures/lane-change-figure";
import { HeadsForest } from "@/components/figures/static-figures";
import { StoryFigure } from "@/components/figures/story-figure";
import { MediaButton } from "@/components/media-button";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const hardware = ["industrial-machine-monitoring", "atm-room-monitoring-ir-ac-control", "agv", "smart-fish-habitat"];
const hardwareNames: Record<string, string> = {
  "industrial-machine-monitoring": "Machine monitor over 4G, Sri Lanka Telecom",
  "atm-room-monitoring-ir-ac-control": "ATM room climate control, Sri Lanka Telecom",
  agv: "Line-following factory vehicle, Variosystems",
  "smart-fish-habitat": "Aquarium that checks its water and feeds the fish"
};

const serviceLink = projects.find((item) => item.slug === "servicelink");

export default function HomePage() {
  return (
    <div>
      <section className="hero split">
        <div className="split-text">
          <h1>Dinupa Devinda</h1>
          <p className="hero-line">AI/ML engineer and software developer</p>
          <p className="lead">
            Applied machine learning in computer vision, audio, sensor data, language models and RAG, from data preparation
            and training to cloud and edge deployment.
          </p>
          <dl className="hero-facts">
            <div><dt>Now</dt><dd>Trainee software engineer (AI/ML), Scicom</dd></div>
            <div><dt>Degree</dt><dd>BSc Eng (Hons), Electrical and Electronic Engineering, SLIIT</dd></div>
          </dl>
          <div className="actions">
            <Link className="button" href="#work">See my work</Link>
            <a className="button button-quiet" href={profile.links.cv} download>Download CV</a>
          </div>
        </div>
        <div className="split-panel">
          <Image className="hero-photo" src={profile.portrait} alt="Dinupa Devinda" width={1254} height={1254} priority />
        </div>
        <HeroTrace />
      </section>

      <section id="work" className="band band-white">
        <div className="wrap">
          <div className="feature">
            <div className="feature-text">
              <h2><Link href="/projects/vehicular-black-box/">A black box that notices risky driving</Link></h2>
              <p>
                It uses cameras, a microphone and a motion sensor to spot risky driving, and reports it to a web dashboard.
                We were a team of three. I built the models and got them running on a Raspberry Pi.
              </p>
              <p className="tools">PyTorch, TensorFlow Lite, ONNX, NCNN, XGBoost</p>
              <Link className="more" href="/projects/vehicular-black-box/">Read the case study</Link>
            </div>
            <MediaButton title="Vehicular Black Box" media={{ type: "video", src: "/data/projects/FYP-h264.mp4", alt: "Vehicular Black Box demo video", poster: "/data/projects/black-box-device.jpg" }} />
          </div>
          <LaneChangeFigure />
        </div>
      </section>

      <section className="band band-dark">
        <div className="wrap feature feature-wide">
          <div className="feature-text">
            <h2><Link href="/projects/tinystories-gpt-story-generator/">A small GPT, written by hand</Link></h2>
            <p>
              I wrote the transformer in PyTorch, trained it on children’s stories, and served it from AWS. It
              has 38.3 million parameters and learned English one character at a time.
            </p>
            <p className="tools">PyTorch, FastAPI, Docker, AWS EC2 and S3</p>
            <Link className="more" href="/projects/tinystories-gpt-story-generator/">Read the case study</Link>
          </div>
          <StoryFigure />
        </div>
      </section>

      <section className="band band-white">
        <div className="wrap feature feature-wide feature-flip">
          <div className="feature-text">
            <h2><Link href="/projects/transformer-scope/">Looking inside GPT-2</Link></h2>
            <p>
              I thought I had found the attention head that knows capital cities. Then I ran a stricter test, and
              it failed. TransformerScope is the workbench I built to find out.
            </p>
            <p className="tools">PyTorch, Transformers, bootstrap statistics</p>
            <Link className="more" href="/projects/transformer-scope/">Read the case study</Link>
          </div>
          <HeadsForest />
        </div>
      </section>

      <section className="band band-dark">
        <div className="wrap feature">
          <div className="feature-text">
            <h2>A marketplace for local services</h2>
            <p>
              On ServiceLink, people can list a service, find one and book it. We were a team of two, and built it
              as a Java API with a React site on top.
            </p>
            <p className="tools">Java, Spring Boot, React, MongoDB, MySQL</p>
            <Link className="more" href="/projects/#servicelink">See it with my other software</Link>
          </div>
          {serviceLink?.media ? <MediaButton title={serviceLink.title} media={serviceLink.media} /> : null}
        </div>
      </section>

      <section className="band band-ask">
        <div className="wrap">
          <h2>Ask my assistant about any of this</h2>
          <p>
            It looks up my project notes, answers only from what it finds, and links its sources. I built it with
            Gemini, Cloudflare Workers and Vectorize.
          </p>
          <div className="actions">
            <AskButton>Ask a question</AskButton>
            <Link className="button button-quiet" href="/projects/ai-portfolio-assistant-rag/">How it works</Link>
          </div>
        </div>
      </section>

      <section className="wrap block">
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

      <section className="wrap block hardware">
        <div className="title-row">
          <h2 className="section-title">Where I started: electronics</h2>
          <Link className="more" href="/projects/">All {projects.length} projects</Link>
        </div>
        <p className="block-intro">
          My degree is in electrical and electronic engineering, and my first builds were devices and factory
          machines. It still helps when the data comes from a sensor, or a model has to run on a small board.
        </p>
        <ul>
          {hardware.map((slug) => {
            const project = projects.find((item) => item.slug === slug);
            return project?.media ? (
              <li key={slug}><MediaButton media={project.media} title={project.title} /><p>{hardwareNames[slug]}</p></li>
            ) : null;
          })}
        </ul>
      </section>

      <section className="band band-dark band-close"><div className="wrap closing">
        <h2>Working on something similar? I’d like to hear about it.</h2>
        <div className="actions">
          <a className="button" href={profile.links.email}>Email me</a>
          <a className="button button-quiet" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div></section>
    </div>
  );
}
