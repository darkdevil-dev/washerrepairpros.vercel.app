import statesData from '../../data/states.js';
import { getFaqsPool } from '../../data/faqsPool.js';
import { getTestimonialsPool } from '../../data/testimonialsPool.js';
import { getWhyChoosePool } from '../../data/whyChoosePool.js';
import { getWhoWeArePool } from '../../data/whoWeArePool.js';
import {
  errorCodeDecoder,
  machineTypes,
  emergencyTriageSteps,
  washerBrands,
  getRegionalWasherProfile
} from '../../data/washerGuides.js';

function getSeededRandom(seedString) {
  let seed = 0;
  for (let i = 0; i < seedString.length; i++) {
    seed = (seed * 31 + seedString.charCodeAt(i)) % 2147483647;
  }
  if (seed <= 0) seed += 2147483646;
  return function() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function shuffleArray(array, randomFunc) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(randomFunc() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default {
  eleventyComputed: {
    geoRegion: (data) => `US-${data.item.state.abbr}`,
    geoPlacename: (data) => `${data.item.city.name}, ${data.item.state.abbr}, United States`,
    metaTitle: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const rand = getSeededRandom(`title-${data.item.state.slug}-${data.item.city.slug}`);
      const titles = [
        `24 Hour Washer Repair in ${city}, ${state} | Same-Day Pros`,
        `24/7 Emergency Washing Machine Repair ${city}, ${state}`,
        `Residential & Commercial Washer Repair Services ${city} ${state}`,
        `Leaking & Drain Washer Repair Company in ${city}, ${state}`,
        `Front-Load & Top-Load Washer Repair ${city}, ${state}`
      ];
      return titles[Math.floor(rand() * titles.length)];
    },
    metaDesc: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const zip = data.item.city.zip ? ` (ZIP ${data.item.city.zip})` : '';
      const rand = getSeededRandom(`desc-${data.item.state.slug}-${data.item.city.slug}`);
      const descs = [
        `Need 24 hour washer repair service in ${city}, ${state}${zip}? Call ${data.site.PHONE} for same-day local pros fixing leaking washers, drain pumps, OE/5C errors & door locks.`,
        `24/7 emergency washing machine repair in ${city}, ${state}. Licensed appliance technicians fix front-load boot seals, spin failures, suspension rods & commercial coin-op units.`,
        `Trusted washing machine repair company in ${city}, ${state}. Connect near you for LG, Samsung, Whirlpool, Maytag, GE & Speed Queen diagnostics 24 hours a day.`,
        `Looking for residential & commercial washer repair services in ${city} ${state}? Call ${data.site.PHONE} for flood leak stabilization, drain pump swaps & stacked laundry repair.`
      ];
      return descs[Math.floor(rand() * descs.length)];
    },
    h1Title: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const rand = getSeededRandom(`h1-${data.item.state.slug}-${data.item.city.slug}`);
      const h1s = [
        `24 Hour Washer Repair in ${city}, ${state}`,
        `24/7 Emergency Washing Machine Repair in ${city}, ${state}`,
        `Residential & Commercial Washer Repair in ${city}, ${state}`,
        `Same-Day Washing Machine Service in ${city}, ${state}`
      ];
      return h1s[Math.floor(rand() * h1s.length)];
    },
    heroDesc: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const county = data.item.city.county ? `${data.item.city.county} County` : data.item.state.name;
      const zipCount = data.item.city.zipCodes ? data.item.city.zipCodes.length : 1;
      const zipNote = zipCount > 1 ? `all ${zipCount} local ZIP codes` : `ZIP ${data.item.city.zip}`;
      const rand = getSeededRandom(`hero-${data.item.state.slug}-${data.item.city.slug}`);
      const intros = [
        `Need 24 hour washer repair service in ${city}, ${state}? Connect with local appliance technicians serving ${county} (${zipNote}) for leaking washers, stuck full drums, OE/5C drain faults, and spin repairs.`,
        `Dealing with water pooling under your machine or a locked door in ${city}, ${state}? Residential & commercial washer repair pros covering ${zipNote} diagnose front-load and top-load units 24/7.`,
        `Searching for a trusted washing machine repair company in ${city}, ${state}? ${data.site.BRAND} connects ${county} homeowners with experienced technicians servicing LG, Samsung, Whirlpool, Maytag, GE & Speed Queen.`,
        `Stopped mid-rinse, banging loudly during spin, or showing a blinking latch error in ${city}, ${state}? Reach local technicians across ${zipNote} for drain pump swaps, suspension rods, and PCB repair.`,
        `Restore reliable laundry power in ${city}, ${state}. Local pros across ${county} repair leaking door boot bellows, water inlet solenoids, stacked condo towers, and commercial coin-op machines.`
      ];
      return intros[Math.floor(rand() * intros.length)];
    },
    ctaCopy: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const rand = getSeededRandom(`cta-${data.item.state.slug}-${data.item.city.slug}`);
      const ctas = [
        {
          title: `Need 24 Hour Washer Repair in ${city}, ${state}?`,
          desc: `Speak with our 24/7 dispatch desk to connect immediately with a local appliance technician serving ${city}.`
        },
        {
          title: `Washer Leaking or Stuck Full in ${city}?`,
          desc: `On-call technicians across ${state} stabilize floor leaks, clear clogged coin traps, and replace OEM pumps fast.`
        },
        {
          title: `Residential & Commercial Washer Service in ${city}, ${state}`,
          desc: `Call now to reach local repair pros experienced with LG, Samsung, Whirlpool, GE, and Speed Queen extractors.`
        }
      ];
      return ctas[Math.floor(rand() * ctas.length)];
    },
    nearbyCities: (data) => {
      const stateObj = statesData.find(s => s.slug === data.item.state.slug);
      if (!stateObj || stateObj.cities.length <= 1) return [];
      const all = stateObj.cities;
      const curSlug = data.item.city.slug;
      const curCounty = data.item.city.county;
      const curIdx = all.findIndex(c => c.slug === curSlug);

      const selected = [];
      const seen = new Set([curSlug]);

      if (curCounty) {
        const countyPeers = all.filter(c => c.county === curCounty && c.slug !== curSlug);
        const startOffset = curIdx >= 0 ? curIdx % Math.max(1, countyPeers.length) : 0;
        for (let i = 0; i < countyPeers.length && selected.length < 10; i++) {
          const cand = countyPeers[(startOffset + i) % countyPeers.length];
          if (!seen.has(cand.slug)) {
            seen.add(cand.slug);
            selected.push(cand);
          }
        }
      }

      const len = all.length;
      const base = curIdx >= 0 ? curIdx : 0;
      for (let step = 1; step < len && selected.length < 14; step++) {
        const forward = all[(base + step) % len];
        if (!seen.has(forward.slug)) {
          seen.add(forward.slug);
          selected.push(forward);
        }
        if (selected.length >= 14) break;
        const backward = all[(base - step + len) % len];
        if (!seen.has(backward.slug)) {
          seen.add(backward.slug);
          selected.push(backward);
        }
      }

      return selected;
    },
    faqs: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`faq-${state.slug}-${city.slug}`);
      const allFaqs = getFaqsPool(city, state, data.site.BRAND, data.site.PHONE);
      return shuffleArray(allFaqs, rand).slice(0, 8);
    },
    testimonials: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`testi-${state.slug}-${city.slug}`);
      const allTestimonials = getTestimonialsPool(city, state, data.site.BRAND);
      return shuffleArray(allTestimonials, rand).slice(0, 3);
    },
    whyChooseContent: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`why-${state.slug}-${city.slug}`);
      const allWhyChoose = getWhyChoosePool(city, state, data.site.BRAND);
      return allWhyChoose[Math.floor(rand() * allWhyChoose.length)];
    },
    whoWeAreContent: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`who-${state.slug}-${city.slug}`);
      const allWhoWeAre = getWhoWeArePool(city, state, data.site.BRAND);
      return allWhoWeAre[Math.floor(rand() * allWhoWeAre.length)];
    },
    regionalRisk: (data) => {
      return getRegionalWasherProfile(data.item.state.abbr, `${data.item.city.name}, ${data.item.state.abbr}`);
    },
    errorCodeDecoder: () => errorCodeDecoder,
    machineTypes: () => machineTypes,
    emergencyTriageSteps: () => emergencyTriageSteps,
    washerBrands: () => washerBrands,
    localCoverageCopy: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const zip = data.item.city.zip ? ` (${data.item.city.zip})` : '';
      const rand = getSeededRandom(`cov-${data.item.state.slug}-${data.item.city.slug}`);
      const variants = [
        `Residents searching for 24 hour washer repair service near me, 24/7 emergency washing machine repair in ${city}, ${state}${zip}, or residential & commercial washer repair services in ${city} ${state} can call ${data.site.PHONE} for same-day drain pump, door boot seal, and spin repairs.`,
        `When you need a washing machine repair company in ${city}, ${state}${zip}, ${data.site.BRAND} connects households and multi-unit managers with local pros handling leaking washing machine repair in ${city}, washer not draining fixes in ${city} ${state}, and emergency lid-lock unlocks near you.`,
        `From 24 hour emergency washer service near me calls and front-load bellows replacements in ${city}, ${state}${zip} to commercial 24/7 coin-op Speed Queen service in ${city} ${state}, call ${data.site.PHONE} for on-site diagnostics and written estimates.`,
        `Whether your top-loader shakes on suspension rods, your LG/Samsung unit flashes OE/5C/UE codes, or stacked closet laundry stalls in ${city}, ${state}${zip}, local technicians provide 24/7 appliance repair near ${city}.`
      ];
      return variants[Math.floor(rand() * variants.length)];
    }
  }
};
