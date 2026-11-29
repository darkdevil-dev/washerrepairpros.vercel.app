export function getTestimonialsPool(city, state, brand) {
  const location = city ? `${city.name}, ${state.abbr}` : state.name;

  return [
    {
      text: `Front-load washer started leaking soapy water onto our laundry room tile mid-spin. ${brand} connected us with a local pro in ${location} who replaced the torn door boot bellows seal the same afternoon.`,
      author: 'Homeowner — Door Boot Leak Repair',
    },
    {
      text: `Our LG washer flashed an OE code with 10 gallons of standing water trapped inside and the door locked shut. The dispatched technician pumped it clear, pulled a hairpin out of the drain pump, and installed a new pump motor cleanly.`,
      author: 'Verified Customer — OE Drain Failure',
    },
    {
      text: `Whirlpool Cabrio top-loader kept banging against the drywall and stalling on UL/UE codes. Replacing all four worn suspension rods in ${location} stopped the violent shaking immediately.`,
      author: 'Property Owner — Top-Load Suspension Fix',
    },
    {
      text: `Samsung front-load stopped spinning completely while towels stayed dripping wet. Our technician tested the rotor sensor and control harness and had the drum spinning smoothly again on the first visit.`,
      author: 'Residential Client — Spin Drive Repair',
    },
    {
      text: `Water kept slowly filling into the stainless basket even when the power button was off. A quick replacement of the cold/hot water inlet valve prevented an overnight floor flood in ${location}.`,
      author: 'Homeowner — Inlet Valve Replacement',
    },
    {
      text: `Locked Maytag door latch held an entire load of soaked uniforms hostage. The local tech released it safely without scratching the panel and swapped in an OEM latch assembly.`,
      author: 'Family Household — Lid Lock Replacement',
    },
    {
      text: `Washer sounded like a freight train during high-speed spin cycles. A licensed appliance pro rebuilt the rear drum bearings and shock struts cleanly at our ${location} home.`,
      author: 'Homeowner — Drum Bearing & Shocks',
    },
    {
      text: `Our hallway closet stacked laundry center needed tight-clearance drain pump service. Having a technician experienced in stacked units in ${location} saved tearing out drywall.`,
      author: 'Condo Owner — Stacked Washer Service',
    },
    {
      text: `Emergency Friday night burst drain hose left our basement laundry wet. Calling ${brand} got a 24/7 technician dispatched quickly to fit braided supply hoses and a new corrugated drain line.`,
      author: 'Weekend Emergency Call — Hose & Flood Stabilization',
    },
    {
      text: `Speed Queen washers at our small apartment complex went down with door-switch faults. Commercial 24/7 technician restored both machines rapidly so tenants had laundry back before Saturday.`,
      author: 'Property Manager — Commercial Coin-Op',
    }
  ];
}
