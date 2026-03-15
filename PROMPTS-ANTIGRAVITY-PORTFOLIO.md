# Prompts para Antigravity + Gemini 3.1 Pro

Usa estos prompts en este orden.

## 0. Contexto base

Pega esto al inicio de una sesión nueva si quieres reforzar el contexto del portfolio.

```text
I am building a personal portfolio.

About me:
- Senior software developer
- Specialized in automations
- Strong in frontend craft
- I work from UX to product
- I want to be positioned as someone who designs systems, not just screens

Project goal:
Create a spectacular portfolio that feels premium, authored, memorable, and highly intentional.

Absolute priorities:
1. hierarchy
2. typography
3. color
4. spacing rhythm
5. motion
6. frontend feasibility

Non-negotiables:
- Avoid generic AI/SaaS aesthetics
- Avoid purple neon gradients
- Avoid lazy glassmorphism
- Avoid repetitive card spam
- Avoid default-looking typography
- Do not jump into code before solving the design direction

Working style:
- Make strong creative decisions
- Explain why each design choice fits my positioning
- If something feels generic, reject it and replace it with a more distinctive alternative
```

## 1. Explorar direcciones creativas

```text
Create 3 radically different creative directions for my personal portfolio.

About me:
- Senior software developer
- Specialized in automations
- Strong in frontend design
- I work from UX to product

What I want:
- A premium and authored portfolio
- A memorable visual identity
- A direction that feels senior and original
- Strong hierarchy and typography

Constraints:
- Avoid generic AI/SaaS landing page aesthetics
- No purple neon gradients
- No lazy glassmorphism
- No repetitive card grids
- No default-looking type choices

For each direction, provide:
1. Name of the direction
2. One-sentence concept
3. Visual language
4. Homepage structure
5. Typography pairing and rationale
6. Color palette and emotional effect
7. Motion philosophy
8. Why it fits my positioning
9. Main risk of becoming generic

Do not write code yet.
```

## 2. Convertir una dirección en sistema visual

Reemplaza `[DIRECCION_ELEGIDA]`.

```text
Take the direction called [DIRECCION_ELEGIDA] and turn it into a complete visual system for my portfolio.

Priorities:
1. hierarchy
2. typography
3. color
4. spacing
5. component language
6. responsive behavior

I want:
- strong editorial hierarchy
- premium typography with clear personality
- a restrained but memorable color system
- a layout rhythm that feels intentional
- a desktop and mobile experience that still feels premium

Deliver:
1. Design manifesto
2. Information hierarchy
3. Grid system
4. Spacing rhythm
5. Typography scale
6. Color tokens with semantic roles
7. Component language
8. Responsive behavior
9. What to avoid at all costs
10. Brutal self-critique
```

## 3. Diseñar la narrativa de la homepage

```text
Design the full homepage narrative for this portfolio.

Mandatory sections:
- Hero
- Selected work
- Capabilities
- Process
- About / philosophy
- CTA

Requirements:
- The page must feel like a crafted product, not a resume dump
- The hierarchy must be obvious within 3 seconds
- Each section must earn its place
- Use contrast, whitespace, typography scale, and pacing intentionally
- Explain where visual intensity should rise and where it should calm down

Output:
1. Section order
2. Narrative goal of each section
3. Content hierarchy inside each section
4. Visual weight of each section
5. Transition logic between sections
6. Risks of losing clarity
```

## 4. Diseñar tipografía y color con más profundidad

```text
Deepen the typography and color system for the approved portfolio direction.

Focus:
- typographic personality
- readability
- hierarchy
- emotional tone
- brand distinctiveness

For typography:
- propose headline type direction
- propose body type direction
- define scale, contrast, density, and usage rules
- explain why it fits a developer focused on automation, frontend craft, UX, and product

For color:
- define background, foreground, accent, muted, border, and interactive colors
- explain emotional roles
- explain how color supports hierarchy
- avoid predictable startup aesthetics

Output:
1. Typography strategy
2. Type hierarchy
3. Color system
4. Accessibility notes
5. Common mistakes to avoid
```

## 5. Diseñar el sistema de motion

```text
Design a motion system for this portfolio.

Goal:
Use motion to express automation, orchestration, precision, state change, and product thinking.

Requirements:
- Every animation must have a narrative or UX purpose
- Respect reduced motion
- Keep the system performant and realistic for production
- Define what must stay static so motion has contrast
- Avoid decorative motion

Define:
1. Motion concept
2. Static vs animated elements
3. Entry animations
4. Scroll-triggered behavior
5. Hover and focus interactions
6. Section transitions
7. Loading states if needed
8. Timing ranges
9. Easing recommendations
10. Performance guardrails
11. Self-critique
```

## 6. Adaptación mobile sin perder impacto

```text
Adapt the approved portfolio system to mobile without losing the premium feeling.

Requirements:
- Do not collapse into a generic stacked landing page
- Preserve hierarchy, typography intent, and visual rhythm
- Define what simplifies on mobile and what must remain expressive
- Simplify motion for mobile while keeping identity

Output:
1. Mobile hierarchy
2. Typography adjustments
3. Spacing adjustments
4. Layout changes
5. Motion changes
6. Touch interaction notes
7. Risks of becoming generic on mobile
```

## 7. Implementación frontend

```text
Turn the approved portfolio direction into a frontend implementation plan.

Requirements:
- preserve the art direction
- preserve hierarchy and typography intent
- preserve color semantics
- use semantic HTML
- use accessible interaction patterns
- define a clean token strategy
- keep motion production-friendly
- keep responsive behavior intentional from mobile to desktop

Output:
1. Design summary
2. Component map
3. Semantic structure
4. CSS token strategy
5. Responsive behavior plan
6. Motion implementation approach
7. Accessibility notes
8. Performance risks
9. Build order

Do not flatten the design into a generic template.
```

## 8. Auditoría anti-genérica

```text
Audit the current portfolio direction brutally.

Evaluate:
- Does it feel generic?
- Does it look like a template?
- Is the hierarchy strong enough?
- Is the typography distinctive enough?
- Are the colors memorable or predictable?
- Is the motion meaningful or ornamental?
- Could this portfolio belong to anyone else?

Output:
1. 10 specific weaknesses
2. Why each weakness hurts the positioning
3. 10 stronger replacements
4. 3 bold changes that would make the portfolio feel truly authored
```

## 9. Prompt final para construir

Úsalo solo cuando ya estés satisfecho con la dirección.

```text
Implement the approved portfolio direction.

Rules:
- preserve the approved hierarchy
- preserve the approved typography intent
- preserve the approved color semantics
- preserve the approved motion rationale
- do not introduce generic startup UI patterns
- do not weaken the concept during implementation

Build with:
- semantic structure
- accessible patterns
- responsive behavior
- production-friendly motion
- clean reusable components
- clear design tokens

Before writing code:
1. restate the approved design direction
2. restate the non-negotiables
3. list the sections and components to build

Then proceed with implementation.
```

## Orden recomendado

1. Contexto base
2. Explorar direcciones creativas
3. Convertir una dirección en sistema visual
4. Diseñar la narrativa de la homepage
5. Diseñar tipografía y color con más profundidad
6. Diseñar el sistema de motion
7. Adaptación mobile
8. Auditoría anti-genérica
9. Implementación frontend
