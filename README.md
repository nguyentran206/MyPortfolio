# Tran Thi Thao Nguyen — Applied AI Portfolio

A React and Vite portfolio featuring five selected project case studies across applied AI, machine learning, NLP, computer vision, optimization, and distributed data processing.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). To create and inspect the production bundle:

```sh
npm run build
npm run preview
```

Run the configured linter with:

```sh
npm run lint
```

## Portfolio structure

- `src/data/projects.js` is the single source for project cards, case studies, display order, technologies, assets, and resource links.
- `src/pages/Home.jsx` contains the hero, two confirmed featured projects, capabilities, education, and contact call to action.
- `src/pages/Projects.jsx` renders the five selected projects.
- `src/pages/ProjectDetail.jsx` and `src/components/CaseStudyLayout.jsx` render the project-specific detail routes.
- `src/assets/project-evidence/` contains approved diagrams and project-generated visuals used by the site.

To add or reorder a project, update its record and `visibility`/`featuredOrder` in `src/data/projects.js`. The third project remains selected but is not a homepage feature until its individual contribution and final result table are confirmed. Projects without a confirmed contribution statement omit that section.

## Content boundaries

Project cards and case studies are maintained in `src/data/projects.js`. Keep evaluation context beside metrics. Do not describe validation output as test performance, claim time-window feasibility in the current routing implementation, claim independent OCR accuracy, or state PageRank convergence under the saved run.

The homepage omits a CV download because no current CV file was available. Graduation status is not stated. Project repositories and the translation checkpoint/demo links were checked for HTTP availability during implementation; the demo is described as an application demo, not production model serving.
