---
title: Checking Static Routes
description: A quick way to verify that collection links match the pages Astro generates.
date: 2026-12-14
---

When a link leads to a 404, run a production build and look for the expected path in the route output. Then open the generated index and check that its link points to the same URL.

Try this with a post from a subfolder as well as a post at the root of the collection. That gives you a quick check that the loader’s file pattern covers both locations.
