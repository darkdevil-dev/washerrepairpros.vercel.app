export const errorCodeDecoder = [
  {
    code: 'OE / 5C / F21',
    brands: 'LG · Samsung · Whirlpool',
    meaning: 'Drain Timeout Fault',
    symptom: 'Standing water remains in drum; cycle stalls before spin.',
    action: 'Inspect coin trap filter, kinked drain hose, and drain pump impeller.'
  },
  {
    code: 'UE / UR / DC',
    brands: 'LG · Samsung · GE',
    meaning: 'Unbalanced Spin Load',
    symptom: 'Drum repeatedly refills and stops without reaching high RPM.',
    action: 'Check worn suspension rods, shock absorbers, and stator hall sensor.'
  },
  {
    code: 'IE / 4C / F8E1',
    brands: 'LG · Samsung · Maytag',
    meaning: 'Water Fill Failure',
    symptom: 'Tub takes over 8 minutes to fill or only enters warm/cold.',
    action: 'Clear sediment inlet screens or replace failed water inlet valve solenoids.'
  },
  {
    code: 'DE / dL / F5E2',
    brands: 'LG · Whirlpool · Electrolux',
    meaning: 'Door / Lid Lock Error',
    symptom: 'Washer beeps and refuses to start or unlock at cycle end.',
    action: 'Test thermal wax motor / magnetic latch switch and door strike alignment.'
  },
  {
    code: 'LE / 3E / F7E1',
    brands: 'LG · Samsung · Whirlpool',
    meaning: 'Motor / Tachometer Locked',
    symptom: 'Drum hums or jerks slightly then shuts down with motor code.',
    action: 'Check rotor position sensor (RPS), shift actuator, and motor inverter PCB.'
  },
  {
    code: 'E20 / SD / SUD',
    brands: 'Frigidaire · GE · Whirlpool',
    meaning: 'Suds & Pressure Switch Fault',
    symptom: 'Excessive foam or trapped pressure prevents draining and spinning.',
    action: 'Flush air-dome trap hose and test analog pressure transducer switch.'
  }
];

export const machineTypes = [
  {
    type: 'Front-Load HE Washers',
    tag: 'High Efficiency & Steam',
    commonParts: 'Rubber door boot bellows, drain pump filter, shock struts, RPS hall sensor, spider shaft bearings',
    tip: 'Clean the lower coin trap monthly and inspect the gray rubber door fold for hidden tears causing floor leaks.'
  },
  {
    type: 'Top-Load Impeller & Agitator',
    tag: 'High-Capacity Vertical',
    commonParts: 'Shift actuator, suspension rod kit (4-pack), lid lock assembly, drive belt, capacitor, agitator dogs',
    tip: 'If the washer bangs violently on medium loads or stops before spin, weakened suspension springs or actuators are primary culprits.'
  },
  {
    type: 'Stackable & Ventless Combos',
    tag: 'Condo & Closet Units',
    commonParts: 'Slim drain pumps, blower fan thermostats, tight-bend fill hoses, heater elements, control boards',
    tip: 'Unitized laundry towers and compact European models require careful stacking-kit alignment during service.'
  },
  {
    type: 'Commercial & Coin-Op Units',
    tag: 'Speed Queen · Dexter · Maytag',
    commonParts: 'Heavy-duty drain valves, V-belts, coin slide microswitches, high-torque motors, industrial bearings',
    tip: '24/7 commercial scheduling keeps apartment laundry rooms, salons, and multi-unit extractors earning revenue.'
  }
];

export const emergencyTriageSteps = [
  {
    step: '01',
    title: 'Shut Off Quarter-Turn Water Valves',
    detail: 'Reach behind the washer and twist both Hot and Cold shutoff handles 90 degrees clockwise to stop active flooding immediately.'
  },
  {
    step: '02',
    title: 'Cut Power at Outlet or Breaker Box',
    detail: 'Do not stand in water while handling cords. Switch off the dedicated laundry circuit breaker if floor water is present.'
  },
  {
    step: '03',
    title: 'Call 24/7 Emergency Washer Dispatch',
    detail: 'Note your washer brand and any flashing display code (OE, 5C, F21, UE) so your technician arrives with matching OEM parts.'
  }
];

export const washerBrands = [
  { name: 'LG Electronics', note: 'Direct-drive inverters, OE/UE/LE diagnostics & boot seals' },
  { name: 'Samsung', note: 'VRT front-loads, 5C/4C/dc error fixes & suspension rods' },
  { name: 'Whirlpool & Maytag', note: 'HE top-load shift actuators, F21/F5E2 fixes & Bravos/Cabrio' },
  { name: 'GE & Hotpoint', note: 'Profile & UltraFresh vent door seals, pumps & main boards' },
  { name: 'Speed Queen', note: 'Heavy-duty residential TR/TC series & commercial vended gear' },
  { name: 'Bosch & Electrolux', note: 'Compact 24-inch units, door locks & Aquastop fill systems' },
  { name: 'Frigidaire & Kenmore', note: 'Unitized stacked laundry centers, belts & bearings' }
];

const regionalWasherProfiles = {
  hardwater: {
    states: ['AZ', 'NV', 'NM', 'TX', 'OK', 'KS', 'NE', 'SD', 'ND', 'IA', 'IL', 'IN', 'OH', 'UT', 'WY', 'CO', 'ID', 'MT'],
    title: 'Hard Water Scale, Inlet Valve Solenoid & Drain Pump Wear',
    summary: (loc) => `Mineral-rich water supplies across ${loc} accelerate calcium buildup inside hot/cold water inlet screens, rubber sump hoses, and turbine flow meters—triggering slow-fill errors (4C/IE) and sticky fill valves that can weep into idle tubs.`
  },
  freezing: {
    states: ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'MI', 'WI', 'MN'],
    title: 'Basement Frost, Molded Drain Hoses & High-Humidity Seals',
    summary: (loc) => `Cold utility basements and exterior-wall hookups around ${loc} strain rubber supply hoses and standpipe traps, while seasonal humidity accelerates front-load door bellows cracking and corrosion along lower drain pump harnesses.`
  },
  humidcoast: {
    states: ['FL', 'LA', 'MS', 'AL', 'GA', 'SC', 'NC', 'VA', 'MD', 'DE', 'DC'],
    title: 'Coastal Moisture, PCB Relay Corrosion & Flood Prevention',
    summary: (loc) => `High ambient humidity in ${loc} stresses exposed main control PCB relays, lid-lock moisture seals, and upper-floor laundry pan drains—making fast leak intervention and OEM boot gasket replacements essential to protect subfloors.`
  },
  west: {
    states: ['CA', 'OR', 'WA', 'AK', 'HI', 'TN', 'KY', 'MO', 'AR', 'WV'],
    title: 'HE Condo Stacking Towers, Inverter Boards & Quiet Spin Balance',
    summary: (loc) => `Urban condos, townhomes, and busy family laundry rooms throughout ${loc} rely heavily on front-load HE and stacked laundry centers, where worn damper shock struts, plugged coin traps, and inverter motor codes require precise OEM calibration.`
  }
};

export function getRegionalWasherProfile(stateAbbr, locationName) {
  for (const key of Object.keys(regionalWasherProfiles)) {
    if (regionalWasherProfiles[key].states.includes(stateAbbr)) {
      return {
        title: regionalWasherProfiles[key].title,
        text: regionalWasherProfiles[key].summary(locationName)
      };
    }
  }
  return {
    title: 'Reliable Same-Day & 24/7 Washing Machine Diagnostics',
    text: `Residential and commercial laundry rooms across ${locationName} receive fast OEM troubleshooting for leaks, drain pump blockages, spin failures, and flashing error codes.`
  };
}
