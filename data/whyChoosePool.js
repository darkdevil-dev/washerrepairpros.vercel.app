export function getWhyChoosePool(city, state, brand) {
  const location = city ? `${city.name}, ${state.abbr}` : state.name;
  const countyNote = city && city.county ? ` in ${city.county} County` : '';

  return [
    `<p>A failing washing machine in <strong>${location}</strong> can turn a simple laundry load into subfloor water damage within minutes. <strong>${brand}</strong> connects homeowners and property managers${countyNote} with vetted appliance repair pros equipped for same-day and 24/7 leak, drain, and spin diagnostics.</p>
    <p>Participating technicians test drain pump windings, pressure air traps, water inlet solenoids, and hall sensors using OEM specs—avoiding guesswork part-swapping.</p>`,

    `<p>Modern HE front-loaders and computerized top-load washers across <strong>${location}</strong> depend on calibrated door locks, inverter motor boards, and suspension dampers. Technicians reached via <strong>${brand}</strong> service LG, Samsung, Whirlpool, Maytag, GE, Electrolux, Bosch, and Speed Queen equipment cleanly.</p>
    <p>Every visit begins with full error-code and mechanical inspection before your independent technician presents a written repair estimate.</p>`,

    `<p>From burst rubber hoses and torn front-load boot gaskets to roaring rear drum bearings in <strong>${location}</strong>, <strong>${brand}</strong> provides 24 hour access to local appliance specialists ready to protect laundry room floors and cabinets.</p>
    <p>Clean work mats, careful stacked-unit handling, and post-repair spin/fill leak checks ensure dependable cycle performance before departure.</p>`,

    `<p>Whether repairing a residential top-loader or maintaining commercial 24/7 coin-op extractors in <strong>${location}</strong>, <strong>${brand}</strong> simplifies connecting with insured washing machine specialists${countyNote}.</p>
    <p>Speak directly with our dispatch team, review your repair plan on-site with your local technician, and restore trouble-free laundry days fast.</p>`
  ];
}
