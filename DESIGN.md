---
{
  "name": "All Air International Travels & Tours",
  "description": "Landscape-led travel planning: forest green, sage, real photography and self-hosted Manrope.",
  "colors": {
    "ink": "#183e37",
    "muted": "#53665f",
    "surface": "#eef3ee",
    "line": "#d8e2db",
    "white": "#fff",
    "accent": "#183e37",
    "accent-hover": "#27594e",
    "focus": "#29725c"
  },
  "typography": {
    "display": {
      "fontFamily": "Manrope, sans-serif",
      "fontSize": "clamp(3rem, 4.5vw, 4.35rem)",
      "fontWeight": 400,
      "lineHeight": 1.08,
      "letterSpacing": "-0.04em"
    },
    "headline": {
      "fontFamily": "Manrope, sans-serif",
      "fontSize": "clamp(2rem, 3.3vw, 3rem)",
      "fontWeight": 400,
      "lineHeight": 1.12,
      "letterSpacing": "-0.035em"
    },
    "title": {
      "fontFamily": "Manrope, sans-serif",
      "fontSize": "1.25rem",
      "fontWeight": 500,
      "lineHeight": 1.15,
      "letterSpacing": "-0.02em"
    },
    "body": {
      "fontFamily": "Manrope, sans-serif",
      "fontSize": "1rem",
      "fontWeight": 400,
      "lineHeight": 1.65
    },
    "label": {
      "fontFamily": "Manrope, sans-serif",
      "fontSize": "0.875rem",
      "fontWeight": 500,
      "lineHeight": 1.65
    }
  },
  "rounded": {
    "button": "7px",
    "pill": "100px",
    "field": "6px",
    "radius": "16px",
    "mobile-photo": "12px"
  },
  "spacing": {
    "section-block": "70px",
    "field-gap": "20px",
    "card-gap": "28px"
  },
  "components": {
    "button-primary": {
      "backgroundColor": "{colors.ink}",
      "textColor": "{colors.white}",
      "rounded": "{rounded.button}",
      "padding": "12px 22px"
    },
    "button-outline": {
      "backgroundColor": "{colors.white}",
      "textColor": "{colors.ink}",
      "rounded": "{rounded.button}",
      "padding": "12px 22px"
    },
    "field-input": {
      "backgroundColor": "{colors.white}",
      "textColor": "{colors.ink}",
      "rounded": "{rounded.field}",
      "padding": "11px 12px"
    },
    "journey-review": {
      "backgroundColor": "{colors.surface}",
      "rounded": "{rounded.radius}",
      "padding": "28px"
    }
  }
}
---

# All Air design system

## Overview
Landscape-led travel from Kathmandu. The user rejected the basic white layout and requested stronger components and smooth scrolling. Preserve useful content, agency identity and honest request-only planning.

## Colors
Forest ink #183e37 on white; muted #53665f; sage #eef3ee; lines #d8e2db. Pale green #e0f0ca carries the hero action and process headings. Dark panels use white and #d3e1da supporting text. Focus remains #29725c.

## Typography
Self-hosted Manrope regular, medium and semibold. Hero display uses clamp(3rem,4.5vw,4.35rem), regular weight, 1.08 line-height and -0.04em tracking. Section headings use clamp(2rem,3.3vw,3rem), weight 400. Body remains 1rem/1.65; supporting text 0.875–0.9375rem. No condensed or system display face.

## Layout
Photography expansion: student guidance includes a 245px-high airport photo (205px phone). The service showcase displays one large image and readable copy, with 420px desktop imagery, 440–470px tablet imagery and 270px phone imagery. Contact begins with a full-row Kathmandu photograph, 330px desktop, 260px tablet and 225px phone. Below-fold images use lazy loading, intrinsic dimensions and descriptive alt text. Preserve visible subjects while cropping; photographs illustrate services rather than confirmed availability.

experience.css overrides style.css for the homepage; base form primitives remain in style.css. Scoped hero.css and services.css own their replacement sections. Wrapper max 1248px. Sticky header 88px desktop, 76px mobile. The purpose-led hero uses white ground, a 1.16fr/1fr split, direct service headline and real flight-window photography. Photo height is 515px desktop, 535px at 1100px, 520px at 800px and 255px on phones; hero stacks at 600px. Three service anchors span the row below, then stack on phones. Main sections use 90px vertical spacing, 60px at 800px and 48px at 560px.

Destination bento: Sydney spans two rows at left, Tokyo and Bali have image/text rows at right; stacks on phones. Student guidance lives in a sage panel. Holidays use two photo-led editorial cards. Everest pairs a photograph with explanatory text. Practical services use a scoped #services editorial showcase: heading and introduction above a three-option selector, followed by one large image/copy panel. The panel stacks at 600px. Three booking steps form a forest panel. Native FAQs and contact complete the page. Base checkpoints: 1100px,800px,560px; service-specific phone breakpoint 600px. Verify the reported 1274px viewport alongside desktop and phone.

## Elevation & Depth
The Kathmandu contact photograph has one local 850ms crop reveal when first entering view. The observer disconnects after that arrival, reduced motion skips it and a changed motion preference cancels it. Editorial photo hover pans are contained within the frame and disabled for reduced motion. No text is hidden by these effects.
Interaction refinement: supported browsers animate native disclosure content over 360ms with a 220ms opacity transition, mobile-menu arrival over 260ms and journey-review arrival over 320ms. Photo frames contain a 1.035-scale hover/focus pan over 650ms. Stroked link arrows move 4px on hover/focus. These effects are disabled for reduced motion; unsupported disclosure animation falls back to the native instant toggle. Content stays visible without scripts. A subtle header shadow appears after 24px of scrolling, and navigation uses aria-current=location for the latest matching section.

The raised sticky-header state is the only shadow; photography has no decorative overlays. Contrast, thin rules, natural photos and sage surfaces define hierarchy. One 900ms landscape crop arrival; no repeated section reveals. motion.js animates same-page navigation with quartic ease-out over 450–1000ms, updates the hash and moves focus. Wheel, touch, pointer and navigation keys cancel the animation. Reduced motion disables arrival and uses instant anchor scrolling; the final stylesheet explicitly restores root scroll-behavior:auto.

## Shapes
Hero, student, process and contact panels use 24px corners (20px phone). Photo and holiday cards use 16px corners. Everest has a distinctive 90px top-right corner (65px phone). Primary controls and route pills use fully rounded corners. Native form controls retain 6px corners and visible focus.

## Components
Hero: Flights & holidays. From Kathmandu. names the services and location. Request a flight quote selects flights and opens the planner; Explore holidays links to tours. Request-only copy and the actual office address appear beside these actions. Student, holiday and stay/transfer/itinerary anchors provide practical next steps. Planner focus waits for its disclosure expansion and is guarded against stealing focus after another action.
Service showcase: services.css and services.js own the targeted redesign. Stays, Ground travel and Visa itineraries use ARIA tabs with associated tabpanels, roving tabindex, wrapping Left/Right arrows and Home/End. Each service retains its planning/contact action. A 380ms moving selection pill, 550ms photograph crop transition and 400ms copy transition respond to a choice, with prior animations cancelled on repeated input. Reduced motion disables the transitions and cancels active panel animations. Without JavaScript the selector stays hidden and all three service articles remain visible. No autoplay or invented inventory.
Navigation includes Explore, Holidays, Student travel, Services, Contact and Plan a trip; mobile menu retains aria-expanded and Escape behavior. The hero primary action is pale green with a consistent stroked arrow. Route pills are native buttons with hover and focus states. Destination and service presets open and prefill the planner.

The planner is a collapsed sage disclosure, with service selection, labelled native fields and validated dates. Review uses textContent, contains an editable journey summary and prepares a WhatsApp link. Input edits invalidate stale review and remove its link. No automatic delivery, live inventory, checkout or ticket issuance is represented. FAQs remain native details. Admin remains a separate browser-local utility.

## Do's and Don'ts
Keep real photos and provenance, service content, accessible native controls and request-only truth. Preserve reduced-motion support, keyboard focus and cancellable navigation. Avoid generic icon grids, fake reviews, unverified prices, guaranteed baggage or visa claims, decorative loaders and repeated entrance effects.
