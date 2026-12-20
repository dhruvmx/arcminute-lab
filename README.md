# Arcminute
[Open the pendulum lab](https://dhruvmx.github.io/arcminute-lab/) · Open index.html offline · Run `node test.js`

Compare a textbook pendulum to nonlinear motion from the same initial angle. Switch from 5° to 120°, press Start and pause near the first return. Double the length and compare the percentage error with the absolute delay.

The analytic period uses the complete elliptic integral reduced by the arithmetic–geometric mean. The animation independently integrates the nonlinear equation with velocity Verlet. Tests interpolate the first vertical crossing to check the quarter period at 21 angle/length pairs, with a tolerance of 0.1%.

Ideal rigid pendulum, uniform gravity and no losses. A flexible string cannot maintain the assumed constraint at all release angles.

Built for Computational Science Challenge. OpenAI Codex generated the concept, code, tests and text and performed verification. No external libraries or datasets.

## Browser experiment

![Five degrees](before.jpg)

![120 degrees after 5.48 seconds](after.jpg)
