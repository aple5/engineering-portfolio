---
title: "Small-Scale Solid Monopropellant Rocket"
subtitle: "Aluminum, graphite & phenolic nozzle assembly · independent project"
summary: "A multi-material de Laval nozzle engineered around an Aluminum 6061 carrier, graphite throat insert, and dual phenolic thermal liners, documented with 1:1 shop drawings."
order: 1
status: "In design & documentation"
role: "Lead CAD designer & developer"
context: "Independent propulsion design"
tools: ["SOLIDWORKS", "1:1 Shop Drawings", "Tolerancing & Fits", "DXF · STEP · STL"]
highlights: ["Aluminum 6061 carrier", "Graphite de Laval throat", "Phenolic thermal liners", "1:1 CAD drawings"]
hero: "/images/projects/rocket-nozzle-exploded.webp"
heroAlt: "Exploded SolidWorks assembly of the small-scale solid monopropellant rocket nozzle showing the Aluminum 6061 carrier, lower phenolic insulator, graphite throat insert, and upper phenolic converging liner"
heroCaption: "01 / MULTI-MATERIAL NOZZLE STACK"
heroMeta: "ALUMINUM 6061 · GRAPHITE · PHENOLIC"
category: "PROPULSION · INDEPENDENT"
specs:
  - label: "NOZZLE ARCHITECTURE"
    value: "3-Material Stack"
    detail: "Aluminum 6061 carrier, graphite throat, dual phenolic liners"
  - label: "CARRIER ENVELOPE"
    value: "Ø1.748 +0.000/−0.001 in"
    detail: "Dual O-ring grooves · Ø1.646 +0.000/−0.002 in"
  - label: "GRAPHITE THROAT"
    value: "40° Conv. / 15° Div."
    detail: "R0.10 throat radius · Ø0.79 +0.05/−0.00 in exit"
  - label: "CASING RETENTION"
    value: "#8-32 Flat-Bottom Taps"
    detail: "0.22 in deep radial pattern · 45° ± 0.5° indexing"
gallery:
  - src: "/images/projects/rocket-nozzle-assembled.webp"
    alt: "Assembled SolidWorks CAD model of the multi-material rocket nozzle with phenolic entrance liner seated in the Aluminum 6061 carrier"
    caption: "Assembled multi-material stack showing the upper phenolic converging liner nested above the graphite throat and Aluminum 6061 carrier with external O-ring grooves and radial retention bores."
    kind: "render"
    label: "ASSEMBLED STACK"
  - src: "/images/projects/sugar-rocket-motor.webp"
    alt: "Split cutaway SolidWorks assembly of the Aluminum 6061 nozzle carrier capturing the graphite throat insert"
    caption: "Split-carrier cutaway illustrating how the stepped internal bore locates the graphite throat while keeping external O-ring sealing lands clear of the radial #8-32 tapped mounting holes."
    kind: "render"
    label: "CARRIER CUTAWAY"
  - src: "/images/projects/rocket-nozzle-carrier-drawing.webp"
    alt: "1:1 SolidWorks orthographic drawing of the Aluminum 6061 nozzle carrier with Section A-A and Section B-B dimensions and tolerances"
    caption: "Dwg. No. 2 (Scale 1:1) — Aluminum 6061 nozzle carrier defining unilateral outer and bore fits (Ø1.748, Ø1.409), tapered seating angles (3.6°, 6.98°, 15°, 85°), O-ring grooves (.095 in wide), and #8-32 flat-bottom radial threads."
    kind: "drawing"
    label: "DWG. NO. 2 · SCALE 1:1"
  - src: "/images/projects/rocket-graphite-insert-drawing.webp"
    alt: "1:1 SolidWorks orthographic drawing of the graphite throat insert with Section B-B and Section C-C converging-diverging profile"
    caption: "Graphite Insert (Scale 1:1) — Converging-diverging throat insert specifying the 40° entrance cone, R0.10 throat transition, 15° diverging exit cone, and mating tolerances (Ø1.44, Ø0.95, Ø0.79)."
    kind: "drawing"
    label: "GRAPHITE INSERT · 1:1"
---

This independent project develops the propulsion hardware for a small-scale solid monopropellant rocket, centered on a multi-material de Laval nozzle assembly. The work is currently in its design and manufacturing-documentation stage, with no fabrication, static-fire, or flight performance claimed here.

## Multi-material nozzle architecture

A single-material nozzle forces aluminum to handle peak combustion erosion while trying to maintain tight structural seals against the motor casing. Instead, this nozzle separates thermal and mechanical roles across three materials stacked inside one compact cartridge:

- **Aluminum 6061 carrier:** Provides the structural pressure shell, external dual O-ring grooves for casing sealing, and radial `#8-32` flat-bottom tapped holes for mechanical retention.
- **Graphite throat insert:** Sits at the sonic choke point with a `40°` converging entrance, `R0.10` throat transition, and `15°` diverging cone to withstand high-temperature exhaust erosion without distorting the throat area.
- **Upper and lower phenolic liners:** Line the entrance and shield the carrier bore from direct thermal soak, isolating the machined aluminum structure and O-ring lands from peak gas temperatures.

## Shop drawings & fit tolerancing

Every interface in the nozzle stack is carried from 3D SolidWorks assemblies down to 1:1 ANSI-style orthographic drawings for machinist handoff. On **Dwg. No. 2 (Nozzle Carrier)**, unilateral tolerances protect mating concentricity and seal compression: a `Ø1.748 +0.000/−0.001 in` outer diameter, `Ø1.646 +0.000/−0.002 in` O-ring groove roots (`.095 +0.005/−0.000 in` wide), a `Ø1.409 +0.005/−0.000 in` upper bore, and matched `3.6°`, `6.98°`, `15°`, and `85°` seating tapers around the insert cavity.

The **Graphite Insert** drawing defines the mating outer profile (`Ø1.44 +0.00/−0.05 in` upper flange, `Ø0.95 +0.05/−0.00 in` neck) and `Ø0.79 +0.05/−0.00 in` exit contour. Supporting CAD deliverables include `DXF`, `STEP`, and `STL` exports alongside a matching propellant grain mold.

## Ongoing system work

Alongside the nozzle assembly, current design work covers the combustion chamber architecture, remote ignition hardware, and subsonic/sonic/supersonic nozzle sizing calculations prior to prototyping.
