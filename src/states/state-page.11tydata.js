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
    geoRegion: (data) => `US-${data.state.abbr}`,
    geoPlacename: (data) => `${data.state.name}, United States`,
    metaTitle: (data) => {
      const stateName = data.state.name;
      const rand = getSeededRandom(`st-title-${data.state.slug}`);
      const titles = [
        `24 Hour Washer Repair in ${stateName} | Same-Day Pros`,
        `24/7 Emergency Washing Machine Repair Across ${stateName}`,
        `Residential & Commercial Washer Repair Services in ${stateName}`,
        `Front-Load & Top-Load Washer Repair in ${stateName}`
      ];
      return titles[Math.floor(rand() * titles.length)];
    },
    metaDesc: (data) => {
      const stateName = data.state.name;
      const rand = getSeededRandom(`st-desc-${data.state.slug}`);
      const descs = [
        `Need 24 hour washer repair service in ${stateName}? Call ${data.site.PHONE} across ${data.state.cities.length} cities for leaking washers, drain pumps, OE/5C error fixes & door locks.`,
        `24/7 emergency washing machine repair in ${stateName}. Licensed appliance pros fix LG, Samsung, Whirlpool, Maytag, GE & Speed Queen residential and commercial machines.`,
        `Trusted washing machine repair company network in ${stateName}. Same-day dispatch for door boot bellows, spin belts, shift actuators, suspension rods & coin-op extractors.`,
        `Commercial 24/7 laundromat washer service and residential washer repair throughout ${stateName}. On-site diagnostics and written estimates before parts installation.`
      ];
      return descs[Math.floor(rand() * descs.length)];
    },
    h1Title: (data) => {
      const stateName = data.state.name;
      const rand = getSeededRandom(`st-h1-${data.state.slug}`);
      const h1s = [
        `24 Hour Washer Repair Services in ${stateName}`,
        `Residential & Commercial Washing Machine Repair in ${stateName}`,
        `24/7 Emergency Washer Repair Pros Across ${stateName}`
      ];
      return h1s[Math.floor(rand() * h1s.length)];
    },
    faqs: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-faq-${state.slug}`);
      const allFaqs = getFaqsPool(null, state, data.site.BRAND, data.site.PHONE);
      return shuffleArray(allFaqs, rand).slice(0, 6);
    },
    testimonials: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-testi-${state.slug}`);
      const allTestimonials = getTestimonialsPool(null, state, data.site.BRAND);
      return shuffleArray(allTestimonials, rand).slice(0, 3);
    },
    whyChooseContent: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-why-${state.slug}`);
      const allWhyChoose = getWhyChoosePool(null, state, data.site.BRAND);
      return allWhyChoose[Math.floor(rand() * allWhyChoose.length)];
    },
    whoWeAreContent: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-who-${state.slug}`);
      const allWhoWeAre = getWhoWeArePool(null, state, data.site.BRAND);
      return allWhoWeAre[Math.floor(rand() * allWhoWeAre.length)];
    },
    regionalRisk: (data) => {
      return getRegionalWasherProfile(data.state.abbr, data.state.name);
    },
    errorCodeDecoder: () => errorCodeDecoder,
    machineTypes: () => machineTypes,
    washerBrands: () => washerBrands
  }
};
