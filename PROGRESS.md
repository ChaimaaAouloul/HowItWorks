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

## 2026-12-26T10:03:27Z

The ten-topic release deployed successfully. All 26 browser cases passed together. Eight additional axe checks passed in light and dark mode on mobile and desktop. The optional Three.js model loads separately. Its two tests passed for switching views, separating the gears from their axles and resetting the assembly. Vite warns about the optional 526 kB model chunk (134 kB gzip).

## 2026-12-27T07:50:53.076Z

Chromium endurance run on the eleven-lesson build, revision 8447ec1. Completed 15 two-loop playback checks with 14 fitting the viewport and 1 horizontal overflow observations. Latest case rain at 360 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-27T07:51:48Z

The previous run was interrupted between 10:14 UTC on Dec 26 and 07:50 UTC on Dec 27. No continuous work or 15-minute updates were recorded in that gap. Reproduced a 29 px overflow on Hydroelectric dams at 320 px and a failed Space filter assertion after the second space lesson was added. Fixed title wrapping and retained catalog order for filtered results. All 48 desktop and 320 px checks now pass locally across 16 lessons. Progress-only pushes skip redeploying identical site assets. Next verify deployment and retest the narrow layout over extended playback.

## 2026-12-27T08:15:19.632Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 36 two-loop playback checks with 36 fitting the viewport and 0 horizontal overflow observations. Latest case rain at 375 px and 2×. Next continue through the viewport and speed matrix.

## 2026-12-27T08:28:18.842Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 55 two-loop playback checks with 55 fitting the viewport and 0 horizontal overflow observations. Latest case dam at 390 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-27T08:41:30.289Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 75 two-loop playback checks with 75 fitting the viewport and 0 horizontal overflow observations. Latest case camera at 412 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-27T08:54:41.293Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 95 two-loop playback checks with 95 fitting the viewport and 0 horizontal overflow observations. Latest case seasons at 480 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-27T09:55:02.288Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 97 two-loop playback checks with 97 fitting the viewport and 0 horizontal overflow observations. Latest case rocket at 520 px and 1.5×. Next continue through the viewport and speed matrix.

## 2026-12-27T10:55:15.974Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 98 two-loop playback checks with 98 fitting the viewport and 0 horizontal overflow observations. Latest case lungs at 520 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-27T11:58:28+00:00

Pages served 21 lessons with HTTP 200. Checked wheel turns at 14 and 34 rear teeth, 0 and 19.62 N of buoyancy, and keyboard skip on the live site. The local friction model passed both threshold tests. Global search prioritizes title matches, and the arrow navigation regression passed three repeats per viewport after waiting for the lesson heading before sending Ctrl+K.

The separate 16-lesson playback run recorded 103 cases, with 0 overflow observations. The log shows roughly hourly gaps between checkpoints from 08:54 to 11:55 UTC, so the 15-minute cadence was missed. Next verify the deployed friction model and title ranking.

## 2026-12-27T12:13:10Z

Verified the public friction threshold, search ranking and keyboard results. The local export audit generated 92 valid files across 23 lessons, and a public check verified all four formats on Bicycle gears, Friction and Hearing. Pages deployed Beam bridges after its load-distribution checks passed.

Desktop usability testing exposed a blank screen when a tab from an earlier release tried to load the old 3D module after deployment. Resource timing confirmed the module request returned 404. The fix keeps the navigation and 2D diagram usable, offers a fresh reload that retains simulation parameters and isolates the lazy viewer from lesson code. A build with only the bridge title changed produced a byte-identical 3D module. Eight targeted desktop and mobile checks passed, including simulated 404 recovery. Next verify the public build and rerun the interrupted usability checks.

## 2026-12-27T14:55:08.423Z

Chromium endurance run on the 16-lesson build, revision b7111fb. Completed 134 two-loop playback checks with 134 fitting the viewport and 0 horizontal overflow observations. Latest case speaker at 680 px and 0.5×. Next continue through the viewport and speed matrix.

## 2026-12-27T16:55:51Z

Pages run 52106790417 succeeded. On the public site, intercepting the first gear module request produced a 404 followed by a real 200 after recovery, with no page errors. A separate same-profile tab blanked before a hard reload. Its asset revision is unknown. After reload the controls worked, but rotation, zoom and full separation clipped the wheels. Next fit the exploded assembly to the viewport and check the new build. The interval since 14:55 UTC exceeded the requested 15 minutes.

## 2026-12-27T17:20:35Z

Verified live gear framing at 320 and 1440 px after rotating and zooming, and verified that selecting a Hearing step at 320 px brings the diagram back into view. The telescope build initially failed a search test because “focal lens” now matches two topics. The updated test narrows the query before opening Cameras. All 86 local checks on that build passed after the fixes.

Pages returned HTTP 200 with 27 lessons. Verified microphone polarity, telescope magnification and motor torque on the live build. Local axe scans of the 27 lessons in two themes at two widths returned zero violations under the selected WCAG tags across 108 scans. The previous 16-lesson endurance run ended with a playback timeout after the Seasons check. Its cause is unresolved. A new run on bc86a62 tracks frame gaps on the 26-lesson build. Next verify the zipper cutaway on Pages.

## 2026-12-27T17:41:11.321Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 43 two-loop playback checks with 43 fitting the viewport and 0 horizontal overflow observations. Latest case lift at 360 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-27T17:54:23.843Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 63 two-loop playback checks with 63 fitting the viewport and 0 horizontal overflow observations. Latest case camera at 375 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-27T18:55:07.933Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 75 two-loop playback checks with 75 fitting the viewport and 0 horizontal overflow observations. Latest case bridge at 375 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-27T19:55:12.342Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 76 two-loop playback checks with 76 fitting the viewport and 0 horizontal overflow observations. Latest case telescope at 375 px and 2×. Next continue through the viewport and speed matrix.

## 2026-12-27T21:55:15.856Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 78 two-loop playback checks with 78 fitting the viewport and 0 horizontal overflow observations. Latest case gears at 375 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-27T21:56:01Z

The public 30-lesson release passed 240 paused-link round trips across four viewport sizes in both themes, including the parameter endpoints and playback speed. The earlier 28-lesson public audit generated and decoded 112 downloads. The subsequent local speed matrix stopped on Hydraulic lifts at 0.25×. Its clip lasted 41.61 seconds instead of the expected 48 during a gap in execution. A retry is running from that lesson onward. Next check how exports handle long pauses in rendering.

There were 56–120 minute intervals between recorded pushes from 17:59 to 21:55 UTC. The requested 15-minute cadence was missed during these gaps. The new siphon lesson passed both viewport tests after adjusting the water seal and valve.

## 2026-12-27T22:09:39Z

The 32-lesson release passed all 118 local tests in an isolated snapshot after two tests compared a stale 31-lesson build to newer source. The public 320 px export check validated 128 files across those 32 lessons. GitHub Actions then deployed the screen reader updates and piston pump. The older local 0.25× video run retried Hydraulic lifts at 48.006 s but stopped on Zippers at 46.174 s. A fresh public recording check on the guarded build is running.

The production gear retest confirmed framing during rotation, zoom and separation but exposed a first-reset zoom error. The new one-click screenshot comparison failed before the fix at both widths and passed after fitting the assembly only once OrbitControls finished resetting. Both missing-module recovery checks passed. Next retest the deployment.

## 2026-12-27T22:39:43Z

The vacuum release deployed with 36 lessons. Firefox passed 61 checks. WebKit passed 62 of 63 on a run that started before the public catalog updated, then passed the remaining catalog-count check against the deployed release. The Linux WebKit build had no MediaRecorder API. The player now bases video export availability on both canvas capture and an available encoder. Six desktop and mobile checks passed for this change, cancellation and interruption recovery.

The refrigerator cycle passed eight targeted checks, including the 1–5 kJ parameter endpoints and a screen reader description for the expansion step. The public recording matrix has completed 24 lesson recordings at 0.25×. Next verify the refrigerator deployment and continue the speed matrix.

## 2026-12-27T23:55:06.549Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 151 two-loop playback checks with 151 fitting the viewport and 0 horizontal overflow observations. Latest case friction at 480 px and 2×. Next continue through the viewport and speed matrix.

## 2026-12-28T00:37:00.263Z

Chromium endurance run on the 26-lesson build, revision bc86a62. Completed 152 two-loop playback checks with 152 fitting the viewport and 0 horizontal overflow observations. Latest case hearing at 480 px and 1.5×. Next continue through the viewport and speed matrix.

## 2026-12-28T00:56:37Z

The 38-lesson build passed 148 local checks. The Pages deployment succeeded and three WebKit checks passed against the public suspension bridge and refrigerator. The endurance run reached case 152 before a Git authentication failure. The checkpoint pushed successfully on retry. The interval between the previous bridge and progress commits was 72 minutes and the following interval was 42 minutes, missing the requested cadence.

The slow recording run timed out after 29 recordings. The resumed matrix produced a 48.008 s suspension bridge video. The new elbow lesson passed ten targeted checks after scoping quiz choices to buttons, since the diagram and the quiz both label the triceps. Next run the full suite and verify the deployed elbow model.

## 2026-12-28T01:10:33Z

The 40-lesson release passed 158 tests from a fixed snapshot, deployed successfully, and passed 160 automated axe scans across 320 and 1440 px in both themes. Public WebKit checks passed for the catalog, shared quiz keyboard focus and the transition to total internal reflection. One test in the earlier mutable local preview could not load Photosynthesis during a rebuild. Both targeted retests and the isolated suites passed.

Component labels now avoid the readings in four newer lessons. All 16 targeted checks passed locally, and the label regression check passed on public WebKit. All 164 tests passed locally on the 41-lesson bread build. The Pages workflow is still running. The recording matrix completed its 38-lesson 0.25× pass across the original and resumed runs and is partway through 0.5×. The new 39-lesson endurance snapshot has logged 21 two-loop cases. Next verify the public bread model and continue both verification runs.

## 2026-12-28T01:55:12.953Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 24 two-loop playback checks with 24 fitting the viewport and 0 horizontal overflow observations. Latest case telescope at 320 px and 0.5×. Next continue through the viewport and speed matrix.

## 2026-12-28T05:55:17.502Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 25 two-loop playback checks with 25 fitting the viewport and 0 horizontal overflow observations. Latest case microphone at 320 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-28T06:09:39Z

Doppler and mechanical-clock releases deployed. The isolated 42- and 43-lesson suites passed 168 and 172 tests, respectively. On GitHub Pages, four WebKit checks passed on the Doppler release and six Firefox checks passed on the clock release. Axe reported no violations across 168 scans of the 42 lesson pages in both themes at 320 and 1440 px. Chromium verified 172 downloads from the public 43-lesson build at 320 px (SVG, PNG, GIF and portrait video at 2× for each lesson).

The drinking-water treatment lesson passed 12 targeted tests and Pages deployed it. Public interactions and exports are next. The flint-glass prism passed its 12 targeted desktop and mobile checks and was pushed for deployment. All 41 lessons in the earlier slow-export matrix now have measurements at 0.25× and 0.5×. The 1×, 1.5× and 2× continuation is still running. The 39-lesson endurance run completed 47 two-loop cases without horizontal overflow, including an observed 1.617-second frame gap. The most recent feature pushes were less than seven minutes apart.

## 2026-12-28T08:55:11.250Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 50 two-loop playback checks with 50 fitting the viewport and 0 horizontal overflow observations. Latest case camera at 360 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-28T09:54:59.792Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 51 two-loop playback checks with 51 fitting the viewport and 0 horizontal overflow observations. Latest case eclipse at 360 px and 2×. Next continue through the viewport and speed matrix.

## 2026-12-28T10:55:17.692Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 53 two-loop playback checks with 53 fitting the viewport and 0 horizontal overflow observations. Latest case heart at 360 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-28T12:55:10.286Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 79 two-loop playback checks with 79 fitting the viewport and 0 horizontal overflow observations. Latest case rocket at 375 px and 0.5×. Next continue through the viewport and speed matrix.

## 2026-12-28T15:55:19Z

The isolated digestion and vision builds passed 196 and 200 tests. The public digestion build completed 384 unique share-link checks across 48 lessons, four widths and two themes. GitHub Actions deployed the washer build. Its first isolated run hit a busy preview port and the retry is running on port 4318. Execution gaps interrupted video captures and left the last two checkpoint intervals over 100 minutes. Next verify the public eye and spin cycle lessons and repeat interrupted exports.

## 2026-12-28T16:55:23.144Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 100 two-loop playback checks with 100 fitting the viewport and 0 horizontal overflow observations. Latest case hearing at 375 px and 0.25×. Next continue through the viewport and speed matrix.

## 2026-12-28T17:55:22.495Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 101 two-loop playback checks with 101 fitting the viewport and 0 horizontal overflow observations. Latest case bridge at 375 px and 2×. Next continue through the viewport and speed matrix.

## 2026-12-28T18:55:09.983Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 102 two-loop playback checks with 102 fitting the viewport and 0 horizontal overflow observations. Latest case telescope at 375 px and 1.5×. Next continue through the viewport and speed matrix.

## 2026-12-28T19:55:16.564Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 103 two-loop playback checks with 103 fitting the viewport and 0 horizontal overflow observations. Latest case microphone at 375 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-28T20:55:47.176Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 104 two-loop playback checks with 104 fitting the viewport and 0 horizontal overflow observations. Latest case motor at 375 px and 0.5×. Next continue through the viewport and speed matrix.

## 2026-12-28T20:55:48Z

The 52-lesson snapshot passed 216 tests. GitHub Actions deployed the Moon and airplane releases. The public catalog now lists 54 lessons and the thunderstorm page passed all four export checks at 320 px. The last three endurance updates were about an hour apart, missing the 15-minute cadence. The 1× water tower recording was interrupted twice. Next retry missing video combinations and verify the new settling tank model at both speed limits.

## 2026-12-28T21:39:36.524Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 144 two-loop playback checks with 144 fitting the viewport and 0 horizontal overflow observations. Latest case zipper at 390 px and 0.5×. Next continue through the viewport and speed matrix.

## 2026-12-28T22:55:01.097Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 151 two-loop playback checks with 151 fitting the viewport and 0 horizontal overflow observations. Latest case turnout at 390 px and 2×. Next continue through the viewport and speed matrix.

## 2026-12-28T23:55:09.662Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 152 two-loop playback checks with 152 fitting the viewport and 0 horizontal overflow observations. Latest case vacuum at 390 px and 1.5×. Next continue through the viewport and speed matrix.

## 2026-12-29T00:55:10.317Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 178 two-loop playback checks with 178 fitting the viewport and 0 horizontal overflow observations. Latest case hearing at 412 px and 1×. Next continue through the viewport and speed matrix.

## 2026-12-29T02:55:19.494Z

Chromium endurance run on the 39-lesson build, revision fdd2d7a. Completed 179 two-loop playback checks with 179 fitting the viewport and 0 horizontal overflow observations. Latest case bridge at 412 px and 0.5×. Next continue through the viewport and speed matrix.
