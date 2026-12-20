/**
 * Educational articles. General guidance only: no prices, regulations or
 * statistics are stated. Have a qualified professional review before launch,
 * and replace with the client's own voice where possible.
 */
export type Block = { type: "h2"; text: string } | { type: "p"; text: string } | { type: "ul"; items: string[] };
export type Article = { slug: string; title: string; excerpt: string; minutes: number; blocks: Block[] };

export const articles: Article[] = [
  {
    slug: "choosing-a-house-plan",
    title: "Choosing a house plan",
    excerpt: "How to match a plan to your plot, household and budget before you fall for a render.",
    minutes: 4,
    blocks: [
      { type: "p", text: "A house plan is a response to a plot and a household. The most attractive render is not always the plan that suits you, so start with constraints and work towards taste." },
      { type: "h2", text: "Start with the plot" },
      { type: "p", text: "Measure your plot and note its orientation, slope and access. Compare the width and depth with the minimum plot size listed on each plan, and leave room for setbacks required by your local authority." },
      { type: "h2", text: "Count how you live" },
      { type: "ul", items: ["How many bedrooms do you need now, and in five years?", "Do you want one floor or two?", "Is outdoor living important?", "Will relatives or tenants share the house?"] },
      { type: "h2", text: "Think about the budget early" },
      { type: "p", text: "Floor area is the strongest driver of cost, followed by the number of floors and the finishes you choose. A simple footprint is usually cheaper to build than a complex one." },
      { type: "h2", text: "Ask about changes" },
      { type: "p", text: "Most plans can be adjusted. If a plan is close but not perfect, ask whether it can be modified instead of starting from scratch." },
    ],
  },
  {
    slug: "understanding-architectural-drawings",
    title: "Understanding architectural drawings",
    excerpt: "What floor plans, elevations and sections show, and what to check before you build.",
    minutes: 4,
    blocks: [
      { type: "p", text: "A set of drawings is the language that connects your idea, your approvals authority and your builder. Knowing the basics helps you spot problems early." },
      { type: "h2", text: "Floor plans" },
      { type: "p", text: "A floor plan is a horizontal slice through the building, seen from above. It shows walls, doors, windows, room sizes and how spaces connect." },
      { type: "h2", text: "Elevations" },
      { type: "p", text: "Elevations show each face of the building as if you were standing in front of it. They explain the roof shape, window positions and materials." },
      { type: "h2", text: "Sections" },
      { type: "p", text: "A section is a vertical slice that shows floor-to-ceiling heights, roof structure and how levels relate to the ground." },
      { type: "h2", text: "Before you build" },
      { type: "ul", items: ["Check that dimensions match your plot.", "Confirm that drawings are suitable for approvals in your area.", "Ask a qualified professional to confirm structural and services details."] },
    ],
  },
  {
    slug: "planning-a-residential-build",
    title: "Planning a residential build",
    excerpt: "A sensible sequence from land to handover, and the decisions that are hardest to change.",
    minutes: 5,
    blocks: [
      { type: "p", text: "Good building projects are decided long before the first excavation. The order in which you make decisions matters." },
      { type: "h2", text: "A typical sequence" },
      { type: "ul", items: ["Confirm the land, its ownership and its permitted use.", "Define your brief and budget.", "Choose or commission the design.", "Obtain the approvals required by your local authority.", "Appoint a builder and agree scope, price and programme.", "Build, inspect at key stages, and hand over."] },
      { type: "h2", text: "Decisions that are costly to change" },
      { type: "p", text: "Foundations, structure, the position of walls and plumbing, and window openings are expensive to change once built. Settle them on paper." },
      { type: "h2", text: "Plan for the unexpected" },
      { type: "p", text: "Keep a contingency in your budget and allow time for approvals, deliveries and weather." },
    ],
  },
  {
    slug: "understanding-construction-costs",
    title: "Understanding construction costs",
    excerpt: "What drives the cost of a building, and how estimates are put together.",
    minutes: 4,
    blocks: [
      { type: "p", text: "Construction cost is the sum of many parts, and the figure you hear quoted per square metre hides a lot of assumptions." },
      { type: "h2", text: "What drives cost" },
      { type: "ul", items: ["Floor area and number of floors.", "Site conditions, such as slope, soil and access.", "Structure and foundations.", "Finishes and fittings.", "Labour, materials and equipment hire."] },
      { type: "h2", text: "How estimates work" },
      { type: "p", text: "A cost estimate lists the quantities of work and materials and applies rates to each. The earlier the estimate, the less certain it is. Detailed drawings produce more reliable figures." },
      { type: "h2", text: "Saving without compromising" },
      { type: "p", text: "A simple form, a regular structural grid and standard sizes usually save more than cutting quality. Ask for itemised quotations so you can compare like with like." },
    ],
  },
  {
    slug: "choosing-plot-dimensions",
    title: "Choosing plot dimensions",
    excerpt: "How plot size and shape affect what you can build and how the house feels.",
    minutes: 3,
    blocks: [
      { type: "p", text: "The plot sets the limits of the design. A plan that looks perfect on paper may not fit once setbacks and access are taken into account." },
      { type: "h2", text: "Width, depth and shape" },
      { type: "p", text: "Narrow plots favour two-storey layouts. Wide plots suit single-storey homes with courtyards. Irregular shapes may need a custom design." },
      { type: "h2", text: "Setbacks and access" },
      { type: "p", text: "Local rules usually require a minimum distance from boundaries and roads. Leave space for parking, services and future extensions." },
      { type: "h2", text: "Orientation" },
      { type: "p", text: "Position the main rooms and openings to make use of daylight and breezes, and to limit heat gain from afternoon sun." },
    ],
  },
  {
    slug: "modern-architectural-styles",
    title: "Modern architectural styles",
    excerpt: "A short guide to the contemporary, minimalist and tropical looks you will see in the catalogue.",
    minutes: 3,
    blocks: [
      { type: "p", text: "Styles are tools for describing a look. Most homes mix ideas, but a few terms are useful when you browse plans." },
      { type: "h2", text: "Contemporary" },
      { type: "p", text: "Clean lines, large openings and a mix of materials. Often features cantilevers and flat or low-pitched roofs." },
      { type: "h2", text: "Minimalist" },
      { type: "p", text: "Simple volumes, restrained materials and uncluttered interiors. The beauty lies in proportion rather than ornament." },
      { type: "h2", text: "Modern tropical" },
      { type: "p", text: "Deep overhangs, shaded terraces and natural ventilation, adapted to warm climates." },
    ],
  },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
