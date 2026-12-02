# Graph Report - Undangan 2  (2026-12-03)

## Corpus Check
- Corpus is ~35,304 words - fits in a single context window. You may not need a graph.

## Summary
- 86 nodes · 255 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core
- Frontend Core

## God Nodes (most connected - your core abstractions)
1. `Art()` - 24 edges
2. `Band()` - 19 edges
3. `Head()` - 16 edges
4. `App()` - 14 edges
5. `Ico()` - 14 edges
6. `OrnMini()` - 12 edges
7. `Sep()` - 11 edges
8. `Gift()` - 10 edges
9. `Events()` - 9 edges
10. `Hero()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `Ico()`  [EXTRACTED]
  src/App.jsx → src/components/Common.jsx
- `App()` --calls--> `Couple()`  [EXTRACTED]
  src/App.jsx → src/components/Couple.jsx
- `App()` --calls--> `Events()`  [EXTRACTED]
  src/App.jsx → src/components/Events.jsx
- `App()` --calls--> `Footer()`  [EXTRACTED]
  src/App.jsx → src/components/Footer.jsx
- `App()` --calls--> `Gate()`  [EXTRACTED]
  src/App.jsx → src/components/Gate.jsx

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "Frontend Core"
Cohesion: 0.18
Nodes (15): HStrand(), LEFTC, LEFTF, LEFTL, RIGHTC, RIGHTF, RIGHTL, Strands2() (+7 more)

### Community 1 - "Frontend Core"
Cohesion: 0.23
Nodes (8): react, App(), DOCK, getGuest(), useReveal(), Rsvp(), invitation, SPRITE_URL

### Community 2 - "Frontend Core"
Cohesion: 0.40
Nodes (3): @supabase/supabase-js@^2.120.0, @supabase/supabase-js, supabase

### Community 3 - "Frontend Core"
Cohesion: 0.40
Nodes (5): devDependencies, vite@^6.0.7, @vitejs/plugin-react@^4.3.4, vite, @vitejs/plugin-react

### Community 4 - "Frontend Core"
Cohesion: 0.73
Nodes (5): Art(), CoupleStrands(), OrnMini(), Couple(), Person()

### Community 5 - "Frontend Core"
Cohesion: 0.67
Nodes (4): Band(), Head(), Events(), Gallery()

### Community 6 - "Frontend Core"
Cohesion: 0.67
Nodes (4): Corners(), Sep(), Gift(), Quote()

### Community 7 - "Frontend Core"
Cohesion: 0.40
Nodes (4): name, private, type, version

### Community 8 - "Frontend Core"
Cohesion: 0.70
Nodes (4): HeroStrands(), Countdown(), Hero(), useCountdown()

### Community 9 - "Frontend Core"
Cohesion: 0.50
Nodes (4): dependencies, react@^18.3.1, react-dom@^18.3.1, react-dom

### Community 10 - "Frontend Core"
Cohesion: 0.50
Nodes (4): scripts, build, dev, preview

### Community 11 - "Frontend Core"
Cohesion: 0.83
Nodes (3): Ico(), Sidedeco(), Story()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Frontend Core` to `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`?**
  _High betweenness centrality (0.314) - this node is a cross-community bridge._
- **Why does `scripts` connect `Frontend Core` to `Frontend Core`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Why does `Art()` connect `Frontend Core` to `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`, `Frontend Core`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._