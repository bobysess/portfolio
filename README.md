# Astro Starter Kit: Basics

```sh
bun create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## Projects

Project pages are generated from Markdown files in `src/content/projects/`. Add a
file with `title` and `description` frontmatter to create a project card and a
page at `/projects/<filename>/`. The three included projects are examples.

For a software showcase, optionally add `role`, `technologies` and `tags`
arrays, a `date` in `YYYY-MM-DD` format, and `repositoryUrl` and `demoUrl`
HTTP(S) links. For example:

```yaml
---
title: Example project
description: A full-stack application.
role: Full-stack developer
technologies: [React, TypeScript, Node.js, PostgreSQL, Docker]
tags: [Web app, Full-stack]
date: 2024-03-15
repositoryUrl: https://github.com/example/project
demoUrl: https://example.com
---
```

The sample projects and dates are fictional. Only add links to real repositories
and demos. Omitted metadata is not shown.

Each project can include a `## Contents` heading before its other sections.
The `remark-toc` Markdown plugin automatically fills it with links to the
headings that follow. Do not put other content between `## Contents` and the
next heading, as the plugin replaces that area.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
