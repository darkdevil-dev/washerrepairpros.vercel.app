export function getFaqsPool(city, state, brand, phone) {
  const cityName = city ? city.name : state.name;
  const stateName = state.name;
  const location = city ? `${city.name}, ${state.abbr}` : state.name;

  return [
    {
      q: `Where can I find a 24 hour washer repair service near me in ${location}?`,
      a: `You can call ${phone} 24 hours a day to connect with a licensed local appliance repair technician serving ${location}. Dispatchers match residential and commercial laundry calls quickly for leaking hoses, stuck full tubs, drain pump failures, and emergency spin breakdowns.`,
    },
    {
      q: `Do technicians provide 24/7 emergency washing machine repair in ${location}?`,
      a: `Yes. If your washer is actively leaking onto your floor, stuck full of dirty water, emitting a burning electrical odor, or refusing to unlock, 24/7 emergency appliance repair pros serving ${location} prioritize rapid shutoff and stabilization.`,
    },
    {
      q: `Are residential & commercial washer repair services available in ${cityName}, ${state.abbr}?`,
      a: `Yes. Participating technicians across ${cityName} ${state.abbr} service residential front-load, top-load, and stacked laundry centers alongside commercial coin-operated and multi-housing Speed Queen, Dexter, and Maytag machines.`,
    },
    {
      q: `How do I reach a reliable washing machine repair company in ${location}?`,
      a: `Call ${brand} at ${phone} or submit your city, machine brand, and symptom through our Request Service form. Your matched technician performs on-site diagnostics and provides a written repair estimate before installing parts.`,
    },
    {
      q: `Why is my washing machine leaking water on the floor during the spin or fill cycle?`,
      a: `Common leak sources in ${cityName} homes include a torn gray door boot gasket on front-load washers, a loose coin-trap cap, a cracked drain pump housing, worn tub-to-pump rubber bellows, or a loose fill hose gasket. Shut off both wall water valves and call ${phone}.`,
    },
    {
      q: `Why won't my washer drain water out—and what do OE, 5C, or F21 codes mean?`,
      a: `Codes like LG OE, Samsung 5C, and Whirlpool F21 signal a drain timeout. Causes typically include coins, hairpins, or socks lodged inside the clean-out trap or drain pump impeller, a kinked standpipe hose, or a burned-out drain motor.`,
    },
    {
      q: `Why is my washer filling with water and spinning slowly, or not spinning at all?`,
      a: `When clothes remain soaking wet after a cycle in ${location}, the culprit is usually a broken drive belt, failed top-load shift actuator, snapped motor coupler, defective lid/door lock switch, or a stator hall sensor failing to read RPM speed.`,
    },
    {
      q: `My washer door is locked shut with wet clothes inside—can a technician open it safely?`,
      a: `Yes. Do not pry the glass door handle open or you can break the frame. A local appliance technician in ${cityName} will manually drain trapped water if water sensors triggered the lock, test the door latch switch, and replace the lock assembly cleanly.`,
    },
    {
      q: `Why does my washing machine shake violently or sound like a jet engine during spin?`,
      a: `Loud roaring during high-speed extraction usually indicates worn rear tub drum bearings or a cracked aluminum spider arm. Heavy banging and "walking" across the floor point to weak top-load suspension rods or worn front-load shock absorbers.`,
    },
    {
      q: `What causes a top-load washer to stop mid-cycle and keep resetting the rinse timer?`,
      a: `Repeated rinsing and unbalanced UE/UR/dc codes happen when suspension springs lose tension or load-sensing actuators cannot verify basket spin balance in ${location}. Replacing all four damper rods as a matched set typically solves it.`,
    },
    {
      q: `Why does water keep trickling into my washer tub even when it is turned off?`,
      a: `A continuously seeping tub means one of the dual solenoid water inlet valves has failed mechanically or has hard-water sediment holding the rubber diaphragm open. Shut off wall valves immediately and schedule valve replacement in ${cityName}.`,
    },
    {
      q: `Which washing machine brands do local technicians service in ${stateName}?`,
      a: `Independent contractors in our ${stateName} network repair LG, Samsung, Whirlpool, Maytag, GE, Hotpoint, Bosch, Electrolux, Frigidaire, Kenmore, Speed Queen, Amana, and Fisher & Paykel models.`,
    },
    {
      q: `Do local appliance vans carry common washer repair parts for same-day fixes?`,
      a: `Many dispatched technicians stock high-failure OEM washer components on their service vans—including universal drain pumps, shift actuators, door lock switches, water inlet valves, and drive belts—for faster turnaround across ${location}.`,
    },
    {
      q: `Is it worth repairing an older washing machine or replacing it?`,
      a: `If a quality LG, Whirlpool, Maytag, or Speed Queen unit needs a drain pump, door boot seal, inlet valve, lid lock, or suspension rod kit, repair is typically far more economical than buying a new machine. Your technician gives an honest on-site assessment.`,
    },
    {
      q: `Can you repair stacked closet washers and ventless washer-dryer combos in ${cityName}?`,
      a: `Yes. Technicians serving ${location} handle tight-clearance stackable laundry centers, unitized thin-twin towers, and compact 24-inch European front-load or ventless combo units.`,
    },
    {
      q: `What determines the cost of washing machine repair in ${location}?`,
      a: `Repair cost varies by machine style (front-load vs. top-load vs. stacked), OEM part price (pump/valve/latch vs. main PCB board or tub bearing), access complexity, and emergency after-hours scheduling. Your local technician evaluates the unit and shares a written quote prior to repair.`,
    }
  ];
}
