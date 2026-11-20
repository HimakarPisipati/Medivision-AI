import { useState } from 'react';
import {
  BrainCircuit,
  Upload,
  FileCheck,
  Layers3,
  ScanLine,
  FileText,
  ArrowRight,
  FlaskConical,
  ExternalLink,
  Network,
  Database,
  ShieldCheck,
  Code2,
  Users,
  Linkedin,
  Github,
  Globe,
  Share2,
} from 'lucide-react';
import { PageHeading, Panel, Disclaimer, PageFooter } from '@/components/shared/common';
import { Button } from '@/components/ui/button';
import lungIllustration from '@/assets/lung-illustration.jpg';
import { DEVELOPERS, type DeveloperProfile } from '@/config/developers';

const flow = [
  { label: 'X-ray Upload', icon: Upload },
  { label: 'Image Validation', icon: FileCheck },
  { label: 'ResNet50 Preprocessing', icon: Layers3 },
  { label: 'Trained ResNet50 Model', icon: BrainCircuit },
  { label: 'Three-Class Prediction', icon: Network },
  { label: 'Grad-CAM Explanation', icon: ScanLine },
  { label: 'Results & PDF Report', icon: FileText },
];

const techStack = [
  { name: 'Python', category: 'Backend & ML Language', desc: 'Core programming environment for modeling and API services' },
  { name: 'TensorFlow & Keras', category: 'Deep Learning Framework', desc: 'Model definition, transfer learning, and inference runtime' },
  { name: 'ResNet50', category: 'CNN Architecture', desc: '50-layer deep residual neural network fine-tuned for 3-class classification' },
  { name: 'OpenCV', category: 'Computer Vision', desc: 'Digital image processing, heatmap generation, and color mapping' },
  { name: 'FastAPI', category: 'Asynchronous Web Framework', desc: 'High-performance REST API handling uploads, Grad-CAM, and reporting' },
  { name: 'React 19 & TypeScript', category: 'Frontend Architecture', desc: 'Type-safe reactive workspace with modern hooks and state management' },
  { name: 'Vite', category: 'Build Tool & Bundler', desc: 'Fast hot module reloading and optimized production asset bundling' },
  { name: 'Tailwind CSS', category: 'Styling System', desc: 'Modern utility-first styling with custom OKLCH design tokens' },
  { name: 'Framer Motion', category: 'UI Animation Engine', desc: 'Fluid transitions and accessible motion-respecting animations' },
];

export function AboutPage() {
  return (
    <>
      <PageHeading
        title="Research with a clear purpose"
        description="MediVision AI — AI-Powered Chest X-Ray Disease Detection System."
      />

      {/* Hero Intro */}
      <section className="about-intro">
        <div>
          <span className="eyebrow text-primary">
            <FlaskConical size={13} />
            Computer vision research
          </span>
          <h2>
            Intelligent Imaging.
            <br />
            Explainable AI.
          </h2>
          <p>
            MediVision AI explores how deep learning can support chest X-ray screening while making model behavior easier to inspect. Built as a final-year computer vision project, it brings a trained ResNet50 model into a focused, transparent research experience.
          </p>
          <div className="flex gap-2 mt-5 flex-wrap">
            {['COVID', 'Normal', 'Viral Pneumonia'].map(name => (
              <span className="tag" key={name}>
                {name}
              </span>
            ))}
          </div>
        </div>
        <div className="about-image">
          <img
            src={lungIllustration}
            alt="Conceptual digital lungs, not a clinical X-ray"
            width={1200}
            height={800}
          />
          <span>CONCEPTUAL VISUALIZATION · NOT A MEDICAL SCAN</span>
        </div>
      </section>

      {/* MEET THE DEVELOPERS SECTION */}
      <Panel
        title="Meet the Developers"
        icon={Users}
        action={<span className="tag">Project Authors & Researchers</span>}
        className="mb-6"
      >
        <div className="panel-body">
          <p className="text-[11px] text-muted-foreground mb-5 max-w-2xl leading-relaxed">
            MediVision AI was conceived, designed, and engineered as an advanced final-year academic and research initiative in artificial intelligence and computer vision.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DEVELOPERS.map((dev: DeveloperProfile) => (
              <div
                key={dev.id}
                className="developer-card border border-border rounded-lg p-5 bg-card hover:border-primary/50 transition-all duration-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4">
                    {dev.avatarUrl ? (
                      <img
                        src={dev.avatarUrl}
                        alt={dev.name}
                        className="w-12 h-12 rounded-full object-cover border border-border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center font-bold text-base border border-border shrink-0">
                        {dev.initials}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-foreground tracking-tight">
                        {dev.name}
                      </h3>
                      <p className="text-[11px] font-medium text-primary mt-0.5">
                        {dev.role}
                      </p>
                      <span className="inline-block text-[9px] uppercase tracking-wider text-muted-foreground mt-1">
                        MediVision AI Project Team
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                    {dev.description}
                  </p>
                </div>

                {/* Social Links */}
                <div className="mt-5 pt-3.5 border-t border-border flex items-center gap-2 flex-wrap">
                  {dev.links.github ? (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="h-8 px-2.5 text-xs flex items-center gap-1.5"
                    >
                      <a
                        href={dev.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${dev.name}'s GitHub Profile`}
                      >
                        <Github size={13} />
                        <span>GitHub</span>
                        <ExternalLink size={10} className="text-muted-foreground" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled
                      className="h-8 px-2.5 text-xs flex items-center gap-1.5 text-muted-foreground/60 cursor-not-allowed"
                      title="GitHub link not configured"
                    >
                      <Github size={13} />
                      <span>GitHub</span>
                    </Button>
                  )}

                  {dev.links.linkedin ? (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="h-8 px-2.5 text-xs flex items-center gap-1.5"
                    >
                      <a
                        href={dev.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${dev.name}'s LinkedIn Profile`}
                      >
                        <Linkedin size={13} />
                        <span>LinkedIn</span>
                        <ExternalLink size={10} className="text-muted-foreground" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled
                      className="h-8 px-2.5 text-xs flex items-center gap-1.5 text-muted-foreground/60 cursor-not-allowed"
                      title="LinkedIn profile URL can be added in developers configuration"
                    >
                      <Linkedin size={13} />
                      <span>LinkedIn</span>
                    </Button>
                  )}

                  {dev.links.portfolio ? (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="h-8 px-2.5 text-xs flex items-center gap-1.5"
                    >
                      <a
                        href={dev.links.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${dev.name}'s Portfolio`}
                      >
                        <Globe size={13} />
                        <span>Portfolio</span>
                        <ExternalLink size={10} className="text-muted-foreground" />
                      </a>
                    </Button>
                  ) : null}

                  {dev.links.other ? (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="h-8 px-2.5 text-xs flex items-center gap-1.5"
                    >
                      <a
                        href={dev.links.other}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${dev.name}'s Profile`}
                      >
                        <Share2 size={13} />
                        <span>Profile</span>
                        <ExternalLink size={10} className="text-muted-foreground" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* Architecture Flow */}
      <Panel title="From upload to explanation" icon={Network} className="mb-6">
        <div className="panel-body">
          <div className="architecture-flow">
            {flow.map((step, i) => (
              <div className="contents" key={step.label}>
                <div className="arch-node">
                  <step.icon size={16} />
                  {step.label}
                </div>
                {i < flow.length - 1 && (
                  <ArrowRight size={14} className="text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* Technology Stack Section */}
      <Panel
        title="Technology Stack & Architecture"
        icon={Code2}
        action={<span className="tag">Active Tech Ecosystem</span>}
        className="mb-6"
      >
        <div className="panel-body">
          <p className="text-[11px] text-muted-foreground mb-4">
            MediVision AI integrates modern full-stack web engineering with state-of-the-art computer vision libraries:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {techStack.map(t => (
              <div
                key={t.name}
                className="p-3 border border-border rounded-md bg-secondary/20 flex flex-col justify-between"
              >
                <div>
                  <strong className="text-xs font-semibold text-foreground block">{t.name}</strong>
                  <span className="text-[10px] text-primary font-medium">{t.category}</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* Project Details Grid */}
      <div className="insights-grid">
        <Panel title="The dataset" icon={Database}>
          <div className="panel-body prose">
            <h3>COVID-19 Radiography Database</h3>
            <p>
              The project uses the COVID-19 Radiography Database from Kaggle, focusing on three classes: COVID, Normal, and Viral Pneumonia. Dataset labels and research evaluations are not substitutes for a clinician’s assessment.
            </p>
            <Button variant="link" asChild className="p-0 h-auto text-[11px]">
              <a
                href="https://www.kaggle.com/datasets/tawsifurrahman/covid19-radiography-database"
                target="_blank"
                rel="noreferrer"
              >
                View the dataset on Kaggle <ExternalLink />
              </a>
            </Button>
          </div>
        </Panel>

        <Panel title="The trained model" icon={BrainCircuit}>
          <div className="panel-body prose">
            <h3>ResNet50 · TensorFlow / Keras</h3>
            <p>
              The existing model takes 224 × 224 RGB inputs. The Python pipeline applies <code>tf.keras.applications.resnet50.preprocess_input</code> before inference. Transfer learning and fine-tuning adapt the residual network to the target classification task.
            </p>
            <p>
              The frontend does not train a model or duplicate image preprocessing. All inference is handled by the existing Python implementation.
            </p>
          </div>
        </Panel>

        <Panel title="A connected research architecture" icon={Code2}>
          <div className="panel-body prose">
            <h3>React workspace → FastAPI → Python pipeline</h3>
            <p>
              The React 19 and TypeScript frontend handles image selection, previews, and results. FastAPI validates uploads, calls the trained ResNet50 model, returns Grad-CAM visualizations, and generates PDF reports with the existing ReportLab utilities.
            </p>
            <p>
              Model evaluation and benchmark metrics are shown only when verified by the backend. No additional database or hosted service is required.
            </p>
          </div>
        </Panel>

        <Panel title="Educational use & limitations" icon={ShieldCheck}>
          <div className="panel-body prose">
            <h3>A prototype, not a medical diagnosis</h3>
            <p>
              MediVision AI is an educational AI-assisted screening prototype developed for academic and research purposes. It is not a substitute for professional medical diagnosis, clinical evaluation, or treatment. Always consult qualified healthcare professionals for medical advice.
            </p>
            <p>
              Image quality, acquisition differences, dataset bias, and model limitations can affect predictions. Grad-CAM supports interpretability, but does not prove that a prediction is medically correct.
            </p>
          </div>
        </Panel>
      </div>

      <Disclaimer />
      <PageFooter />
    </>
  );
}
