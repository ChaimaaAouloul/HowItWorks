# Build log

## 2026-12-26T09:52:24Z

Initialized the React, TypeScript and Vite project on main. No pre-commit hooks found. GitHub returned HTTP 403 for Pages activation with build_type workflow. Admin setup is pending. Next up are the player, animated diagrams and browser tests.

## 2026-12-26T09:54:52Z

TypeScript and the Vite production build passed for five initial lessons, the shared player, filters, bookmarks and quizzes. Browser checks and diagram annotations are next.

## 2026-12-26T09:56:54Z

GitHub now reports Pages is enabled with the workflow source. After fixing Playwright context options and selector races, all 12 mobile and desktop cases passed locally. Next check the deployment and add labeled diagrams.

## 2026-12-26T09:58:17Z

Pinned the Actions runner to Ubuntu 24.04 after 26.04 rejected Playwright browser setup. The shared player now labels each step. Added local GIF encoding, portrait fact cards and parameterized quiz links. All 14 local cases passed.

## 2026-12-26T10:01:25Z

Verified the live Pages HTML (HTTP 200) after the runner fix. Added waves, speakers, hydroelectric dams, ballpoint pens and float glass. All ten categories have working lessons. All 24 initial cases passed. Two further regression cases verify that zero-flow links keep the turbine stopped. Next expand interaction and documentation.
