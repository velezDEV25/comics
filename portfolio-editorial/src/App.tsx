import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from './components/layout/Container';
import { Divider } from './components/layout/Divider';
import { Spacer } from './components/layout/Spacer';
import { Masthead } from './components/ui/Masthead';
import { ProjectItem } from './components/ui/ProjectItem';
import { ListStructural } from './components/ui/ListStructural';
import { TextLink } from './components/ui/TextLink';
import { motion } from 'framer-motion';

function Home() {
  const protocolData = [
    { title: '01 / Frontend Craft', items: ['React / TypeScript', 'CSS Architecture', 'Framer Motion', 'State Machines'] },
    { title: '02 / Automation', items: ['CI/CD Pipelines', 'Node.js Scripting', 'Testing Protocols', 'Workflow Optimization'] },
    { title: '03 / Product / UX', items: ['Systems Design', 'Interaction Design', 'Accessibility', 'Prototyping'] },
  ];

  return (
    <div className="w-full min-h-screen bg-bg selection:bg-accent/30 text-text-primary pb-xl">
      <Container className="min-h-[75vh] flex flex-col justify-center pt-xl pb-md">
        <Masthead
          headline="Engineering the interface."
          subheadline="Senior product engineer specializing in high-fidelity frontend craft and deep system automation."
        />
        <div className="mt-md text-meta font-mono tracking-widest text-text-muted">
          AVAILABLE 03.2026 // UX+DEV
        </div>
      </Container>

      <Spacer size="xl" />

      <Container>
        <div className="text-meta font-mono uppercase text-border mb-xs tracking-widest">
          01 / Selected Work
        </div>
        <Divider />
        <Spacer size="md" />

        <div className="flex flex-col gap-y-xl">
          <ProjectItem
            number="01"
            title="Automated Lending System"
            thesis="Orchestrated a complex state-machine driven frontend for loan processing, reducing application friction by 40%."
            imageSrc="https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=2670&auto=format&fit=crop"
            roles={['Frontend Architecture', 'UX Engineering']}
            techStack={['React', 'TypeScript', 'XState', 'Tailwind']}
          />

          <ProjectItem
            number="02"
            title="Design System Compiler"
            thesis="Built a CLI pipeline that translates Figma design tokens into type-safe CSS and React components automatically."
            imageSrc="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop"
            roles={['Automation Logic', 'CLI Tooling']}
            techStack={['Node.js', 'Chalk', 'AST Parsing']}
          />

          <ProjectItem
            number="03"
            title="Executive Dashboard"
            thesis="A high-density data visualization interface respecting strict enterprise accessibility and performance budgets."
            imageSrc="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
            roles={['Product Design', 'State Management']}
            techStack={['React', 'D3.js', 'Framer Motion']}
          />
        </div>
      </Container>

      <Spacer size="xl" />

      <Container>
        <div className="text-meta font-mono uppercase text-border mb-xs tracking-widest">
          02 / The Protocol
        </div>
        <Divider />
        <Spacer size="lg" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-md md:gap-x-md mb-lg">
          <div className="md:col-span-8 md:col-start-5">
            <h2 className="text-h2 font-serif text-text-primary tracking-tight leading-none m-0">
              Connecting logic to human experience.
            </h2>
          </div>
        </div>

        <ListStructural data={protocolData} />
      </Container>

      <Spacer size="xl" />

      <Container>
        <div className="text-meta font-mono uppercase text-border mb-xs tracking-widest">
          03 / The Author
        </div>
        <Divider />
        <Spacer size="lg" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-md md:gap-x-md">
          <div className="md:col-span-6 md:col-start-4">
            <h2 className="text-h2 font-serif text-text-primary tracking-tight leading-none mb-md">
              I believe code is a design tool.
            </h2>
            <div className="text-body font-sans text-text-muted space-y-md text-measure leading-relaxed">
              <p>
                I started in UX, obsessing over how systems feel to humans. I moved into automation because I wanted those systems to be flawless. For the past decade, I've lived in the tension between pure logic and visual execution.
              </p>
              <p>
                A premium product isn't just a list of features. It's an authored experience where every byte downloaded, every frame rendered, and every pixel aligned serves a deliberate purpose.
              </p>
              <p>
                I don't just write functional components; I design systems that scale elegantly, from the build pipeline to the browser paint.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <Spacer size="xl" />

      <Container>
        <div className="text-meta font-mono uppercase text-border mb-xs tracking-widest">
          04 / The Colophon
        </div>
        <Divider />
        <Spacer size="lg" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-xl lg:gap-x-md pb-xl">
          <div className="lg:col-span-6">
            <h2 className="text-display font-serif text-text-primary uppercase tracking-tighter mix-blend-difference leading-[0.8] pb-0 mb-md relative left-[-0.05em]">
              Initiate.
            </h2>
            <div className="flex flex-col items-start gap-y-sm">
              <TextLink to="mailto:hello@example.com" external className="text-h2 font-serif">Email</TextLink>
              <TextLink to="https://github.com" external className="text-h2 font-serif">Github</TextLink>
              <TextLink to="https://linkedin.com" external className="text-h2 font-serif">LinkedIn</TextLink>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end items-end">
            <div className="text-meta font-mono text-text-muted opacity-50 uppercase tracking-widest">
              Hand-coded in 2026.<br />
              Typeset in Instrument Serif and Inter.<br />
              All systems functional.
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
