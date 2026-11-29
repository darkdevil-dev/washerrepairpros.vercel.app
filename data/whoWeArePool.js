export function getWhoWeArePool(city, state, brand) {
  const location = city ? city.name : state.name;
  const countyText = city && city.county ? `${city.county} County` : `${state.name}`;
  const zipLabel = city && city.zip ? `ZIP ${city.zip}` : state.abbr;

  if (city) {
    return [
      `<p>Homeowners and property managers across <strong>${location}, ${state.abbr}</strong> turn to <strong>${brand}</strong> for rapid connection to local appliance repair technicians specializing in emergency washing machine diagnostics. Whether you have a leaking front-load door boot or a top-loader stuck full of water in ${countyText}, local pros arrive ready to isolate leaks and replace faulty pumps, belts, and actuators.</p>`,

      `<p>From blinking Samsung 5C and LG OE/UE error codes to snapped Whirlpool shift actuators in <strong>${location}, ${state.abbr}</strong>, <strong>${brand}</strong> routes requests to vetted technicians serving ${zipLabel} who diagnose PCB relays, drain motors, and lid switches with precision.</p>`,

      `<p><strong>${brand}</strong> connects households in <strong>${location}, ${state.abbr}</strong> with specialists experienced in high-efficiency front-load and top-load repairs—covering water inlet valves, stainless tub bearings, door lock mechanisms, and braided flood-safe hoses across ${countyText}.</p>`,

      `<p>A washer banging violently across the laundry floor or refusing to unlock wet clothes disrupts every routine around <strong>${location}, ${state.abbr}</strong>. Through <strong>${brand}</strong>, residents in ${zipLabel} reach local pros stocking suspension rod kits, shock struts, and OEM lock switches.</p>`,

      `<p>Got a stacked laundry center wedged in a closet or a multi-unit commercial extractor down in <strong>${location}, ${state.abbr}</strong>? <strong>${brand}</strong> connects ${countyText} residents and facility managers with commercial 24/7 washer technicians experienced in tight-clearance service.</p>`,

      `<p>Notice musty standing water beneath your washer, tripped GFCI outlets, or jet-engine spin roaring in <strong>${location}, ${state.abbr}</strong>? Local technicians reached via <strong>${brand}</strong> perform multimeter winding and sensor tests before recommending OEM component replacements.</p>`,

      `<p>Both single-family households and coin-operated laundry facilities in <strong>${location}, ${state.abbr}</strong> depend on uptime. Technicians in the <strong>${brand}</strong> referral network around ${zipLabel} service residential HE washers alongside Speed Queen, Dexter, and Maytag Commercial machines.</p>`,

      `<p>Whether a coin clogged the drain impeller overnight or a water inlet solenoid will not shut off in <strong>${location}, ${state.abbr}</strong>, <strong>${brand}</strong> offers 24 hour dispatch coordination across ${state.name} so emergency leaks never sit until Monday.</p>`
    ];
  }

  return [
    `<p>Welcome to <strong>${brand}</strong>, a nationwide US referral platform connecting homeowners, condo managers, and commercial laundromats across <strong>${location}</strong> with experienced local washing machine repair technicians available 24/7.</p>
    <p>When a washer starts flooding the floor, stalls with standing dirty water, locks a heavy load inside, or shakes the floor joists during high-speed spin, fast on-site diagnostics protect both your machine and your property across ${location}.</p>
    <h3>Complete Residential &amp; Commercial Washer Coverage</h3>
    <p>Participating appliance technicians handle leaking rubber door boot seals, drain pump and coin-trap cleanouts, drive belts and shift actuators, top-load suspension rod kits, inlet valves, rear tub bearings, and main PCB control boards on LG, Samsung, Whirlpool, Maytag, GE, Bosch, and Speed Queen machines.</p>`,

    `<p>Across <strong>${location}</strong>, busy households cannot afford to sit for weeks waiting on factory warranty backlogs while laundry piles up or soaked clothing mildews inside a locked drum.</p>
    <p><strong>${brand}</strong> connects ${location} residents with local technicians equipped with common OEM pumps, latches, inlet solenoids, and belts—plus commercial 24/7 service for apartment laundry rooms, salons, and coin laundries.</p>`
  ];
}
