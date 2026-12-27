import type { MaterialSlug, ScrapCategoryId, CityId } from '@/config/business';

export interface MaterialDetailContent {
  title: string;
  shortDesc: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  acceptedHeading: string;
  acceptedExamples: string[];
  pricingHeading: string;
  pricingFactors: string[];
  prepHeading: string;
  prepTips: string[];
  ctaHeading: string;
  ctaBody: string;
}

export interface Dictionary {
  meta: {
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    whatWeBuyTitle: string;
    whatWeBuyDescription: string;
    serviceAreasTitle: string;
    serviceAreasDescription: string;
    contactTitle: string;
    contactDescription: string;
    notFoundTitle: string;
    keywords: string[];
  };
  aria: {
    mainNav: string;
    mobileNav: string;
    mobileDialog: string;
    breadcrumb: string;
    benefitsRegion: string;
    quickContactBar: string;
    whatWeBuySubmenu: string;
  };
  common: {
    skipToContent: string;
    callNow: string;
    whatsappNow: string;
    getQuoteWhatsApp: string;
    chatOnWhatsApp: string;
    askOnWhatsApp: string;
    requestPrice: string;
    viewDetails: string;
    backToTop: string;
    menu: string;
    closeMenu: string;
    switchLanguage: string;
    otherLanguageLabel: string;
    basedInLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    facebookLabel: string;
    visitFacebook: string;
    breadcrumbHome: string;
    materialExampleBadge: string;
  };
  header: {
    utilityServing: string;
    navHome: string;
    navAbout: string;
    navWhatWeBuy: string;
    navServiceAreas: string;
    navContact: string;
    allMaterialsLink: string;
    dropdownSubtitle: string;
  };
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    directPhoneLabel: string;
    imageAlt: string;
    coverageTag: string;
  };
  benefits: {
    items: {
      title: string;
      description: string;
      icon: 'price' | 'layers' | 'shield' | 'map';
    }[];
  };
  materialsSection: {
    eyebrow: string;
    heading: string;
    description: string;
    exploreAll: string;
    featuredBadge: string;
    otherBlockTitle: string;
    otherBlockBody: string;
    otherBlockCta: string;
  };
  materials: Record<ScrapCategoryId, {
    name: string;
    shortDesc: string;
    imageAlt: string;
  }>;
  materialDetails: Record<MaterialSlug, MaterialDetailContent>;
  aboutSection: {
    eyebrow: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    points: string[];
    cta: string;
    imageAlt: string;
    caption: string;
  };
  quoteSteps: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  quoteForm: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    scrapTypeLabel: string;
    scrapTypePlaceholder: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    unitLabel: string;
    units: {
      kg: string;
      ton: string;
      unsure: string;
    };
    cityLabel: string;
    cityPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    optionalTag: string;
    requiredTag: string;
    whatsappNoticeTitle: string;
    whatsappNoticeBody: string;
    whatsappReadyTitle: string;
    whatsappReadyBody: string;
    whatsappReadyCta: string;
    photoTip: string;
    summaryMetalsLabel: string;
    summaryMetalsValue: string;
    summaryAreasLabel: string;
    summaryAreasValue: string;
    livePreviewLabel: string;
    livePreviewEmptyScrap: string;
    livePreviewEmptyCity: string;
    livePreviewEmptyQty: string;
    directCallHeading: string;
    directCallSub: string;
    errors: {
      scrapTypeRequired: string;
      cityRequired: string;
    };
  };
  serviceAreas: {
    eyebrow: string;
    heading: string;
    description: string;
    inquireCta: string;
    mapTitle: string;
    mapBadge: string;
    mapSubtitle: string;
    cities: Record<CityId, {
      name: string;
      tag: string;
      description: string;
    }>;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    description: string;
    disclaimer: string;
    openLightboxLabel: string;
    closeLightbox: string;
    previousImage: string;
    nextImage: string;
    items: {
      src: string;
      title: string;
      caption: string;
      alt: string;
      span?: 'wide' | 'tall' | 'standard';
    }[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    description: string;
    whatsappCta: string;
    callCtaPrefix: string;
    imageAlt: string;
  };
  footer: {
    description: string;
    navHeading: string;
    materialsHeading: string;
    contactHeading: string;
    rightsReserved: string;
    serviceAreasLabel: string;
    developedBy: string;
  };
  pages: {
    about: {
      eyebrow: string;
      heading: string;
      lead: string;
      storyHeading: string;
      storyBody1: string;
      storyBody2: string;
      focusHeading: string;
      focusItems: {
        title: string;
        description: string;
      }[];
      sellersEyebrow: string;
      sellersHeading: string;
      sellersSubtitle: string;
      sellersItems: {
        code: string;
        title: string;
        description: string;
      }[];
      coverageEyebrow: string;
      coverageHeading: string;
      coverageBody: string;
      coverageCta: string;
      materialsHeading: string;
      materialsBody: string;
      viewMaterialsCta: string;
    };
    whatWeBuy: {
      eyebrow: string;
      heading: string;
      lead: string;
      overviewNote: string;
      pricingNoteHeading: string;
      pricingNoteBody: string;
    };
    serviceAreas: {
      eyebrow: string;
      heading: string;
      lead: string;
      detailsEyebrow: string;
      detailsHeading: string;
      detailsSubtitle: string;
      cityDetails: Record<
        CityId,
        {
          summary: string;
          highlights: string[];
          ctaLabel: string;
        }
      >;
      checklistEyebrow: string;
      checklistHeading: string;
      checklistSubtitle: string;
      checklistItems: {
        title: string;
        description: string;
      }[];
      metalsHeading: string;
      metalsBody: string;
      metalsCta: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      lead: string;
      directChannelsHeading: string;
      phoneCardTitle: string;
      phoneCardBody: string;
      whatsappCardTitle: string;
      whatsappCardBody: string;
      areasCardTitle: string;
      areasCardBody: string;
      noteText: string;
    };
    notFound: {
      code: string;
      heading: string;
      description: string;
      backHome: string;
      contactCta: string;
    };
  };
}

export const en: Dictionary = {
  meta: {
    homeTitle: 'Scrap Buyer Dammam | Sell Scrap Metal in Dammam & Jubail',
    homeDescription:
      'Sell iron, copper, aluminum, steel, stainless steel, and brass scrap in Dammam, Jubail, and Al Ahsa. Contact Scrap Buyer Dammam for competitive prices by phone or WhatsApp.',
    aboutTitle: 'About Us | Scrap Buyer Dammam',
    aboutDescription:
      'Learn about Scrap Buyer Dammam — a local scrap metal buyer based in Dammam, Saudi Arabia serving customers in Dammam, Jubail, and Al Ahsa with competitive prices and reliable service.',
    whatWeBuyTitle: 'What Scrap Metals We Buy | Scrap Buyer Dammam',
    whatWeBuyDescription:
      'We buy iron, copper, aluminum, steel, stainless steel, brass, and other scrap metals across Dammam, Jubail, and Al Ahsa. Send photos on WhatsApp for a price inquiry.',
    serviceAreasTitle: 'Service Areas: Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
    serviceAreasDescription:
      'Scrap Buyer Dammam purchases scrap metal from customers in Dammam, Jubail, and Al Ahsa in Saudi Arabia. Reach our team directly by phone or WhatsApp.',
    contactTitle: 'Contact Scrap Buyer Dammam | Request a Scrap Metal Quote',
    contactDescription:
      'Contact Scrap Buyer Dammam by phone at +966 55 761 5090 or via WhatsApp to share your scrap metal details, location, and request a competitive price.',
    notFoundTitle: 'Page Not Found | Scrap Buyer Dammam',
    keywords: [
      'Scrap Buyer Dammam',
      'Scrap Metal Buyer Dammam',
      'Scrap Buyers in Dammam',
      'Copper Scrap Buyer Dammam',
      'Iron Scrap Buyer Dammam',
      'Aluminum Scrap Buyer Dammam',
      'Scrap Buyer Jubail',
      'Scrap Buyer Al Ahsa',
      'Sell Scrap Metal Saudi Arabia',
    ],
  },
  aria: {
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    mobileDialog: 'Navigation menu',
    breadcrumb: 'Breadcrumb',
    benefitsRegion: 'Key business benefits',
    quickContactBar: 'Quick contact actions',
    whatWeBuySubmenu: 'Toggle What We Buy categories menu',
  },
  common: {
    skipToContent: 'Skip to main content',
    callNow: 'Call Now',
    whatsappNow: 'WhatsApp',
    getQuoteWhatsApp: 'Get a Quote on WhatsApp',
    chatOnWhatsApp: 'Chat on WhatsApp',
    askOnWhatsApp: 'Ask on WhatsApp',
    requestPrice: 'Request a Price',
    viewDetails: 'Material Details',
    backToTop: 'Back to top',
    menu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchLanguage: 'Switch to Arabic',
    otherLanguageLabel: 'العربية',
    basedInLabel: 'Based in',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    facebookLabel: 'Facebook',
    visitFacebook: 'Scrap Buyer Dammam on Facebook',
    breadcrumbHome: 'Home',
    materialExampleBadge: 'Material Example',
  },
  header: {
    utilityServing: 'Serving Dammam, Jubail & Al Ahsa, Saudi Arabia',
    navHome: 'Home',
    navAbout: 'About Us',
    navWhatWeBuy: 'What We Buy',
    navServiceAreas: 'Service Areas',
    navContact: 'Contact',
    allMaterialsLink: 'View All Scrap Categories',
    dropdownSubtitle: 'We purchase ferrous and non-ferrous scrap metals',
  },
  hero: {
    eyebrow: 'SCRAP METAL BUYERS IN SAUDI ARABIA',
    headingLine1: 'Sell Your Scrap Metal',
    headingLine2: 'in Dammam',
    description:
      'We buy iron, copper, aluminum, steel, stainless steel, brass, and other scrap metals across Dammam, Jubail, and Al Ahsa at competitive prices.',
    primaryCta: 'Get a Quote on WhatsApp',
    secondaryCta: 'Call Now',
    directPhoneLabel: 'Direct Line & WhatsApp',
    imageAlt:
      'Representative industrial metal sorting yard with sorted copper wire coils, heavy steel beams, and aluminum profiles',
    coverageTag: 'Dammam · Jubail · Al Ahsa',
  },
  benefits: {
    items: [
      {
        title: 'Competitive Prices',
        description: 'Fair, market-aligned offers for your scrap metal.',
        icon: 'price',
      },
      {
        title: 'Multiple Metal Types',
        description: 'Iron, copper, aluminum, steel, stainless steel & brass.',
        icon: 'layers',
      },
      {
        title: 'Reliable Service',
        description: 'Clear, straightforward communication from start to finish.',
        icon: 'shield',
      },
      {
        title: 'Serving Three Cities',
        description: 'Local scrap buyer for Dammam, Jubail, and Al Ahsa.',
        icon: 'map',
      },
    ],
  },
  materialsSection: {
    eyebrow: 'OUR MATERIALS',
    heading: 'What Scrap Metals Do We Buy?',
    description:
      'Explore the different types of scrap metal we purchase across Dammam, Jubail, and Al Ahsa. Select a material to learn more or request a quote on WhatsApp.',
    exploreAll: 'Explore All Categories',
    featuredBadge: 'Core Metal',
    otherBlockTitle: 'Have another type of scrap metal?',
    otherBlockBody:
      'Send us a photo on WhatsApp to ask about your material and discuss available pricing.',
    otherBlockCta: 'Ask on WhatsApp',
  },
  materials: {
    'copper-scrap': {
      name: 'Copper Scrap',
      shortDesc:
        'Bare copper wire, copper pipes, tubing, coils, and clean industrial copper offcuts.',
      imageAlt: 'Representative example of bare copper wire coils and copper pipe scrap',
    },
    'iron-scrap': {
      name: 'Iron Scrap',
      shortDesc:
        'Heavy iron, cast iron sections, iron plates, and assorted ferrous iron scrap.',
      imageAlt: 'Representative example of stacked heavy iron scrap and cast iron plates',
    },
    'aluminum-scrap': {
      name: 'Aluminum Scrap',
      shortDesc:
        'Extruded aluminum profiles, sheets, clean offcuts, and assorted aluminum metal scrap.',
      imageAlt: 'Representative example of bundled aluminum profiles and clean aluminum scrap',
    },
    'steel-scrap': {
      name: 'Steel Scrap',
      shortDesc:
        'Structural steel beams, rebar cutoffs, steel plates, and workshop steel scrap.',
      imageAlt: 'Representative example of structural steel beams, rebar, and steel plate scrap',
    },
    'stainless-steel-scrap': {
      name: 'Stainless Steel Scrap',
      shortDesc:
        'Stainless steel sheets, industrial pipes, flanges, and fabrication offcuts.',
      imageAlt: 'Representative example of brushed stainless steel sheets and pipes',
    },
    'brass-scrap': {
      name: 'Brass Scrap',
      shortDesc:
        'Yellow brass fittings, valves, rods, turnings, and solid brass hardware.',
      imageAlt: 'Representative example of yellow brass valves, fittings, and rods',
    },
    'other-metal-scrap': {
      name: 'Other Metal Scrap',
      shortDesc:
        'Have mixed or specialty scrap metals? Share a clear photo on WhatsApp to inquire.',
      imageAlt: 'Representative example of assorted sorted metal scrap alloys',
    },
  },
  materialDetails: {
    'copper-scrap': {
      title: 'Copper Scrap',
      shortDesc: 'We buy clean bare copper wire, pipes, coils, and industrial copper scrap.',
      imageAlt: 'Representative example of clean copper wire coils and copper scrap',
      seoTitle: 'Copper Scrap Buyer in Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
      seoDescription:
        'Sell copper scrap in Dammam, Jubail, and Al Ahsa. Scrap Buyer Dammam buys bare copper wire, pipes, tubing, and industrial copper offcuts at competitive prices.',
      intro:
        'Scrap Buyer Dammam purchases copper scrap from individuals, contractors, workshops, and businesses across Dammam, Jubail, and Al Ahsa. Whether you have bare wire, plumbing copper tubing, or clean industrial offcuts, contact our team directly to discuss your material.',
      acceptedHeading: 'Common Forms of Copper Scrap',
      acceptedExamples: [
        'Bare bright copper wire and stripped electrical copper strands',
        'Clean copper pipes, plumbing tubing, and copper coils',
        'Copper busbars, sheets, and fabrication offcuts',
        'Mixed or oxidized copper scrap (pricing varies by condition)',
      ],
      pricingHeading: 'What Affects Copper Scrap Pricing?',
      pricingFactors: [
        'Copper grade and purity (for example, bare bright copper vs. mixed or coated copper)',
        'Cleanliness and whether insulation, solder, or attachments are removed',
        'Approximate total quantity in kilograms or tons',
        'Prevailing scrap metal market conditions at the time of inquiry',
      ],
      prepHeading: 'Helpful Steps Before Requesting a Quote',
      prepTips: [
        'Keep copper separate from brass, aluminum, and iron scrap if possible.',
        'Take clear daylight photos showing the type and condition of the copper.',
        'Share your approximate weight and your city (Dammam, Jubail, or Al Ahsa) on WhatsApp.',
      ],
      ctaHeading: 'Looking to Sell Copper Scrap?',
      ctaBody:
        'Send photos and your approximate quantity of copper scrap on WhatsApp or call our team directly.',
    },
    'iron-scrap': {
      title: 'Iron Scrap',
      shortDesc: 'We buy heavy iron scrap, cast iron, structural iron, and assorted iron materials.',
      imageAlt: 'Representative example of stacked heavy iron scrap plates and sections',
      seoTitle: 'Iron Scrap Buyer in Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
      seoDescription:
        'Sell iron scrap in Dammam, Jubail, and Al Ahsa. Contact Scrap Buyer Dammam by phone or WhatsApp for competitive iron scrap prices.',
      intro:
        'We buy a wide range of iron scrap across Dammam, Jubail, and Al Ahsa. From heavy industrial iron plates and cast iron parts to leftover metal from workshops or sites, you can reach out directly to request a competitive price.',
      acceptedHeading: 'Common Forms of Iron Scrap',
      acceptedExamples: [
        'Heavy melting iron and thick iron structural pieces',
        'Cast iron components, covers, and solid iron blocks',
        'Iron pipes, rods, and workshop metal cutoffs',
        'Assorted ferrous iron scrap sorted or mixed',
      ],
      pricingHeading: 'What Affects Iron Scrap Pricing?',
      pricingFactors: [
        'Thickness and density of the iron (heavy iron vs. light sheet iron)',
        'Presence of non-metallic materials or heavy contamination',
        'Approximate total quantity available for sale',
        'Current regional scrap metal market conditions',
      ],
      prepHeading: 'Helpful Steps Before Requesting a Quote',
      prepTips: [
        'Separate iron from non-ferrous metals such as copper, aluminum, and brass.',
        'Capture wide and close-up photos so our team can assess the iron type.',
        'Let us know your city and approximate quantity when messaging on WhatsApp.',
      ],
      ctaHeading: 'Have Iron Scrap to Sell?',
      ctaBody:
        'Share your iron scrap photos and location via WhatsApp or call us directly to discuss pricing.',
    },
    'aluminum-scrap': {
      title: 'Aluminum Scrap',
      shortDesc: 'We buy extruded aluminum profiles, sheets, offcuts, and clean aluminum scrap.',
      imageAlt: 'Representative example of clean aluminum extrusions and offcuts',
      seoTitle: 'Aluminum Scrap Buyer in Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
      seoDescription:
        'Sell aluminum scrap in Dammam, Jubail, and Al Ahsa. Scrap Buyer Dammam buys aluminum profiles, sheets, and offcuts at competitive prices.',
      intro:
        'Scrap Buyer Dammam purchases clean and mixed aluminum scrap across Dammam, Jubail, and Al Ahsa. If you have leftover architectural profiles, sheet offcuts, or industrial aluminum scrap, contact our team for a straightforward price inquiry.',
      acceptedHeading: 'Common Forms of Aluminum Scrap',
      acceptedExamples: [
        'Extruded aluminum frames, rails, and architectural profiles',
        'Clean aluminum sheets, plates, and workshop offcuts',
        'Cast aluminum parts and solid aluminum scrap pieces',
        'Assorted aluminum metal scrap (clean or with minor attachments)',
      ],
      pricingHeading: 'What Affects Aluminum Scrap Pricing?',
      pricingFactors: [
        'Type of aluminum (clean extruded profiles, sheet aluminum, or cast aluminum)',
        'Whether steel screws, rubber gaskets, or non-metal attachments are present',
        'Total approximate weight or volume',
        'Current market conditions for non-ferrous scrap metals',
      ],
      prepHeading: 'Helpful Steps Before Requesting a Quote',
      prepTips: [
        'Separate clean aluminum extrusions from iron or steel fixtures where practical.',
        'Take clear photos showing the aluminum profile or sheet thickness.',
        'Send your location and estimated weight through WhatsApp to request a price.',
      ],
      ctaHeading: 'Ready to Sell Aluminum Scrap?',
      ctaBody:
        'Contact Scrap Buyer Dammam on WhatsApp with photos of your aluminum scrap or call our direct line.',
    },
    'steel-scrap': {
      title: 'Steel Scrap',
      shortDesc: 'We buy structural steel beams, rebar, steel plates, and workshop steel scrap.',
      imageAlt: 'Representative example of structural steel beams and rebar scrap',
      seoTitle: 'Steel Scrap Buyer in Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
      seoDescription:
        'Sell steel scrap in Dammam, Jubail, and Al Ahsa. Scrap Buyer Dammam buys structural steel, rebar, plates, and steel offcuts at competitive prices.',
      intro:
        'We buy structural and industrial steel scrap in Dammam, Jubail, and Al Ahsa. Whether you have leftover steel beams, rebar lengths, cut plates, or metal fabrication offcuts, reach out to our team to discuss your scrap steel.',
      acceptedHeading: 'Common Forms of Steel Scrap',
      acceptedExamples: [
        'Structural steel H-beams, I-beams, channels, and angles',
        'Steel rebar cutoffs and construction steel leftovers',
        'Heavy steel plates, industrial pipes, and steel bars',
        'Metal workshop and fabrication steel offcuts',
      ],
      pricingHeading: 'What Affects Steel Scrap Pricing?',
      pricingFactors: [
        'Steel grade and section thickness (structural heavy steel vs. light sheet steel)',
        'Cleanliness and separation from concrete, wood, or non-metal debris',
        'Approximate weight and overall volume of the material',
        'Prevailing scrap steel market conditions',
      ],
      prepHeading: 'Helpful Steps Before Requesting a Quote',
      prepTips: [
        'Group steel separately from stainless steel and non-ferrous metals.',
        'Take clear photos showing the dimensions and stack of your steel scrap.',
        'Share your city (Dammam, Jubail, or Al Ahsa) and rough weight on WhatsApp.',
      ],
      ctaHeading: 'Selling Steel Scrap in the Eastern Province?',
      ctaBody:
        'Message us on WhatsApp with details of your steel scrap or call us directly to discuss available pricing.',
    },
    'stainless-steel-scrap': {
      title: 'Stainless Steel Scrap',
      shortDesc: 'We buy stainless steel sheets, pipes, flanges, and fabrication offcuts.',
      imageAlt: 'Representative example of brushed stainless steel sheets and pipes',
      seoTitle: 'Stainless Steel Scrap Buyer in Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
      seoDescription:
        'Sell stainless steel scrap in Dammam, Jubail, and Al Ahsa. Contact Scrap Buyer Dammam for competitive prices on stainless steel sheets, pipes, and offcuts.',
      intro:
        'Scrap Buyer Dammam purchases stainless steel scrap from workshops, commercial spaces, and industrial suppliers across Dammam, Jubail, and Al Ahsa. Reach out via WhatsApp or phone to share details about your stainless steel materials.',
      acceptedHeading: 'Common Forms of Stainless Steel Scrap',
      acceptedExamples: [
        'Stainless steel sheets, plates, and laser-cut offcuts',
        'Industrial stainless steel pipes, tubes, and fittings',
        'Commercial stainless steel tables, trays, and clean metal fixtures',
        'Sorted stainless steel fabrication scrap',
      ],
      pricingHeading: 'What Affects Stainless Steel Scrap Pricing?',
      pricingFactors: [
        'Alloy grade and whether the stainless steel is magnetic or non-magnetic',
        'Cleanliness and absence of non-stainless attachments or coatings',
        'Approximate quantity available for sale',
        'Current market conditions for alloy scrap metals',
      ],
      prepHeading: 'Helpful Steps Before Requesting a Quote',
      prepTips: [
        'Keep stainless steel separated from regular carbon steel and iron scrap.',
        'Share clear photos of the stainless steel pieces and mention any known grade.',
        'Include your city and estimated quantity when contacting us on WhatsApp.',
      ],
      ctaHeading: 'Have Stainless Steel Scrap to Sell?',
      ctaBody:
        'Send photos of your stainless steel scrap on WhatsApp or call our team directly for a quote inquiry.',
    },
    'brass-scrap': {
      title: 'Brass Scrap',
      shortDesc: 'We buy yellow brass valves, pipe fittings, rods, turnings, and solid brass.',
      imageAlt: 'Representative example of solid yellow brass valves and pipe fittings',
      seoTitle: 'Brass Scrap Buyer in Dammam, Jubail & Al Ahsa | Scrap Buyer Dammam',
      seoDescription:
        'Sell brass scrap in Dammam, Jubail, and Al Ahsa. Scrap Buyer Dammam buys brass valves, fittings, rods, and solid brass scrap at competitive prices.',
      intro:
        'We buy brass scrap across Dammam, Jubail, and Al Ahsa, including plumbing hardware, valves, fittings, solid brass rods, and workshop turnings. Contact Scrap Buyer Dammam directly to discuss your material and request a competitive price.',
      acceptedHeading: 'Common Forms of Brass Scrap',
      acceptedExamples: [
        'Solid yellow brass plumbing valves and threaded pipe fittings',
        'Clean brass rods, bars, and solid brass hardware',
        'Machining brass turnings and workshop brass offcuts',
        'Mixed brass fittings and non-ferrous brass pieces',
      ],
      pricingHeading: 'What Affects Brass Scrap Pricing?',
      pricingFactors: [
        'Brass type (clean yellow brass, red brass, or mixed brass fittings)',
        'Presence of steel handles, iron threads, or plastic inserts',
        'Approximate weight of the brass scrap',
        'Current market conditions for copper-based alloys',
      ],
      prepHeading: 'Helpful Steps Before Requesting a Quote',
      prepTips: [
        'Keep brass separate from copper, steel, and iron components where possible.',
        'Take close-up photos in good light so the brass condition is clearly visible.',
        'Message us on WhatsApp with your city and approximate quantity.',
      ],
      ctaHeading: 'Want a Quote for Your Brass Scrap?',
      ctaBody:
        'Send photos of your brass fittings or solid brass scrap on WhatsApp, or call us directly.',
    },
  },
  aboutSection: {
    eyebrow: 'ABOUT SCRAP BUYER DAMMAM',
    heading: 'Your Local Scrap Metal Buyer in Dammam',
    paragraph1:
      'Scrap Buyer Dammam is a scrap metal buying business based in Dammam, Saudi Arabia. We purchase a wide range of scrap metals, including iron, copper, aluminum, steel, stainless steel, and brass.',
    paragraph2:
      'Our goal is to provide reliable service and competitive prices for customers across Dammam, Jubail, and Al Ahsa through direct, straightforward phone and WhatsApp communication.',
    points: [
      'Based in Dammam, Saudi Arabia',
      'Multiple scrap metal categories purchased',
      'Competitive market-aligned pricing',
      'Direct phone and WhatsApp communication',
    ],
    cta: 'More About Us',
    imageAlt:
      'Representative industrial metal facility with neatly stacked steel beams, aluminum extrusions, and copper bundles',
    caption: 'Material Example — Sorted Industrial Scrap Metals',
  },
  quoteSteps: {
    eyebrow: 'HOW IT WORKS',
    heading: 'How to Get a Scrap Metal Quote',
    subtitle:
      'A simple, direct three-step way to inquire about selling your scrap metal to our team.',
    steps: [
      {
        number: '01',
        title: 'Share Your Scrap Details',
        description:
          'Tell us what type of scrap metal you have and share clear photos through WhatsApp.',
      },
      {
        number: '02',
        title: 'Tell Us Your Location',
        description:
          'Share your city (Dammam, Jubail, or Al Ahsa) and the approximate quantity of scrap metal.',
      },
      {
        number: '03',
        title: 'Discuss the Price',
        description:
          'Speak directly with our team to discuss the available price and agree on the next steps.',
      },
    ],
  },
  quoteForm: {
    eyebrow: 'WHATSAPP QUOTE INQUIRY',
    heading: 'Get a Quote for Your Scrap Metal',
    subtitle:
      'Fill in your scrap metal details below to prepare a structured WhatsApp inquiry for our team.',
    nameLabel: 'Your Name',
    namePlaceholder: 'e.g., Abdullah Al-Qahtani',
    scrapTypeLabel: 'Scrap Metal Type',
    scrapTypePlaceholder: 'Select scrap metal type',
    quantityLabel: 'Approximate Quantity',
    quantityPlaceholder: 'e.g., 250',
    unitLabel: 'Unit',
    units: {
      kg: 'kg',
      ton: 'ton',
      unsure: 'Unsure',
    },
    cityLabel: 'City',
    cityPlaceholder: 'Select your city',
    messageLabel: 'Additional Message',
    messagePlaceholder:
      'Describe the condition of the metal or any helpful details...',
    submitButton: 'Continue to WhatsApp',
    optionalTag: 'Optional',
    requiredTag: 'Required',
    whatsappNoticeTitle: 'Opens WhatsApp to send your inquiry',
    whatsappNoticeBody:
      'Clicking "Continue to WhatsApp" opens a pre-filled WhatsApp chat with our team. You will need to review and press Send in WhatsApp.',
    whatsappReadyTitle: 'WhatsApp message ready',
    whatsappReadyBody:
      'Your message has NOT been sent yet. If WhatsApp did not open automatically, click the link below to open WhatsApp and press Send.',
    whatsappReadyCta: 'Open Prepared WhatsApp Chat',
    photoTip:
      'Have photos of your scrap? You can attach them directly inside the WhatsApp chat after it opens.',
    summaryMetalsLabel: 'Metals Purchased',
    summaryMetalsValue:
      'Iron, Copper, Aluminum, Steel, Stainless Steel, Brass & Other Metals',
    summaryAreasLabel: 'Service Areas',
    summaryAreasValue: 'Dammam, Jubail & Al Ahsa',
    livePreviewLabel: 'Prepared WhatsApp Summary',
    livePreviewEmptyScrap: 'Select a scrap metal',
    livePreviewEmptyCity: 'Select your city',
    livePreviewEmptyQty: 'Optional (kg / ton)',
    directCallHeading: 'Prefer to speak by phone?',
    directCallSub: 'Call our team directly to discuss your scrap metal.',
    errors: {
      scrapTypeRequired: 'Please select a scrap metal type before continuing.',
      cityRequired: 'Please select your city (Dammam, Jubail, or Al Ahsa).',
    },
  },
  serviceAreas: {
    eyebrow: 'EASTERN PROVINCE COVERAGE',
    heading: 'Areas We Serve',
    description:
      'Based in Dammam, we buy scrap metal from customers across three cities in Saudi Arabia’s Eastern Province.',
    inquireCta: 'Inquire on WhatsApp',
    mapTitle: 'Eastern Province Service Corridor',
    mapBadge: 'KSA · EP',
    mapSubtitle: 'Illustrative schematic of Dammam, Jubail & Al Ahsa',
    cities: {
      dammam: {
        name: 'Dammam',
        tag: 'Home Base',
        description:
          'Our primary base in Saudi Arabia. Contact us directly to sell iron, copper, aluminum, steel, stainless steel, brass, and other scrap metals in Dammam.',
      },
      jubail: {
        name: 'Jubail',
        tag: 'Service Area',
        description:
          'We serve customers looking to sell ferrous and non-ferrous scrap metals in Jubail. Share your scrap details and photos on WhatsApp for a price inquiry.',
      },
      'al-ahsa': {
        name: 'Al Ahsa',
        tag: 'Service Area',
        description:
          'Have scrap metal to sell in Al Ahsa? Reach out to Scrap Buyer Dammam by phone or WhatsApp to discuss your materials and available pricing.',
      },
    },
  },
  gallery: {
    eyebrow: 'MATERIAL REFERENCE',
    heading: 'Scrap Metal Material Examples',
    description:
      'A visual overview of the primary ferrous and non-ferrous metal scrap categories we purchase.',
    disclaimer:
      'Note: Images shown are illustrative material examples representing the types of scrap metals we buy.',
    openLightboxLabel: 'View larger material example',
    closeLightbox: 'Close image preview',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    items: [
      {
        src: '/images/material-copper.jpg',
        title: 'Copper Scrap',
        caption: 'Material example: Bare copper wire coils and stripped copper tubing.',
        alt: 'Material example showing clean copper wire coils and copper scrap',
        span: 'wide',
      },
      {
        src: '/images/material-iron.jpg',
        title: 'Iron Scrap',
        caption: 'Material example: Heavy cast iron plates and industrial iron sections.',
        alt: 'Material example showing heavy dark iron scrap plates',
        span: 'standard',
      },
      {
        src: '/images/material-aluminum.jpg',
        title: 'Aluminum Scrap',
        caption: 'Material example: Clean extruded aluminum profiles and sheet offcuts.',
        alt: 'Material example showing bundled silver aluminum profiles',
        span: 'standard',
      },
      {
        src: '/images/material-brass.jpg',
        title: 'Brass Scrap',
        caption: 'Material example: Solid yellow brass valves, threaded fittings, and rods.',
        alt: 'Material example showing yellow brass valves and pipe fittings',
        span: 'standard',
      },
      {
        src: '/images/material-stainless-steel.jpg',
        title: 'Stainless Steel Scrap',
        caption: 'Material example: Brushed stainless steel sheets, pipes, and flanges.',
        alt: 'Material example showing brushed stainless steel scrap pipes and plates',
        span: 'standard',
      },
      {
        src: '/images/material-steel.jpg',
        title: 'Steel Scrap',
        caption: 'Material example: Structural steel beams, rebar bundles, and steel plates.',
        alt: 'Material example showing structural steel H-beams and rebar',
        span: 'wide',
      },
    ],
  },
  faq: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    heading: 'Common Questions About Selling Scrap Metal',
    subtitle:
      'Clear answers about the metals we purchase, the cities we serve, and how to inquire.',
    items: [
      {
        question: 'What types of scrap metal do you buy?',
        answer:
          'We purchase iron scrap, copper scrap, aluminum scrap, steel scrap, stainless steel scrap, brass scrap, and other types of metal scrap. If you are unsure about a specific metal, send us a clear photo on WhatsApp to ask.',
      },
      {
        question: 'Which areas do you serve?',
        answer:
          'Scrap Buyer Dammam is based in Dammam, Saudi Arabia, and serves customers in Dammam, Jubail, and Al Ahsa.',
      },
      {
        question: 'How can I request a scrap metal price?',
        answer:
          'You can call us directly at +966 55 761 5090, message us on WhatsApp, or use our WhatsApp quote form on this website to share your metal type, approximate quantity, and city.',
      },
      {
        question: 'Can I send pictures of my scrap through WhatsApp?',
        answer:
          'Yes. Sending clear photos of your scrap metal through WhatsApp helps our team understand the material type and condition so we can discuss the available price with you.',
      },
      {
        question: 'How is the price of scrap metal determined?',
        answer:
          'Scrap metal prices vary depending on the metal type, grade, condition, sorting, approximate quantity, and current market conditions. Contact us directly to discuss the available price for your specific material.',
      },
      {
        question: 'How can I contact Scrap Buyer Dammam?',
        answer:
          'You can reach our team directly by phone at +966 55 761 5090 or start a WhatsApp chat at wa.me/966557615090 to ask about your scrap metal and next steps.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'DIRECT SCRAP INQUIRY',
    heading: 'Ready to Sell Your Scrap Metal?',
    description:
      'Contact Scrap Buyer Dammam today to share your scrap metal details and request a competitive price.',
    whatsappCta: 'Chat on WhatsApp',
    callCtaPrefix: 'Call',
    imageAlt: 'Atmospheric dark industrial metal layers catching warm light',
  },
  footer: {
    description:
      'A local scrap metal buyer based in Dammam, Saudi Arabia, purchasing iron, copper, aluminum, steel, stainless steel, brass, and other scrap metals across Dammam, Jubail, and Al Ahsa.',
    navHeading: 'Navigation',
    materialsHeading: 'What We Buy',
    contactHeading: 'Contact & Coverage',
    rightsReserved: 'All rights reserved.',
    serviceAreasLabel: 'Service Areas',
    developedBy: 'Designed & Developed by',
  },
  pages: {
    about: {
      eyebrow: 'ABOUT US',
      heading: 'Reliable Scrap Metal Buying in Dammam',
      lead: 'Scrap Buyer Dammam is a scrap metal buying business based in Dammam, Saudi Arabia, serving customers across Dammam, Jubail, and Al Ahsa.',
      storyHeading: 'Focused on Competitive Prices & Reliable Service',
      storyBody1:
        'We buy a wide variety of ferrous and non-ferrous scrap metals — including iron, copper, aluminum, steel, stainless steel, brass, and other metal scrap. Whether you have sorted metal offcuts or assorted scrap metal to sell, our focus is on offering competitive prices and reliable communication.',
      storyBody2:
        'Customers can connect with our team directly by phone or WhatsApp to share details and photos of their scrap metal, discuss current pricing, and coordinate the next steps clearly.',
      focusHeading: 'How We Work With Sellers',
      focusItems: [
        {
          title: 'Competitive Prices',
          description:
            'We evaluate each inquiry based on material type, condition, quantity, and prevailing metal market conditions.',
        },
        {
          title: 'Wide Range of Metals',
          description:
            'From heavy iron and structural steel to high-value copper, aluminum, stainless steel, and brass scrap.',
        },
        {
          title: 'Regional Focus',
          description:
            'Based in Dammam with dedicated service coverage across Dammam, Jubail, and Al Ahsa.',
        },
        {
          title: 'Direct Communication',
          description:
            'No middlemen or complicated portals — speak or message directly with our team via phone or WhatsApp.',
        },
      ],
      sellersEyebrow: 'WHO WE WORK WITH',
      sellersHeading: 'Who Sells Scrap Metal to Scrap Buyer Dammam?',
      sellersSubtitle:
        'We welcome scrap metal inquiries of different sizes across Dammam, Jubail, and Al Ahsa — from leftover metal pieces to sorted workshop offcuts.',
      sellersItems: [
        {
          code: '01',
          title: 'Individuals & Property Owners',
          description:
            'Selling leftover iron, aluminum frames, copper pipes, brass plumbing fittings, or assorted household metal scrap? Send clear photos on WhatsApp to ask about pricing.',
        },
        {
          code: '02',
          title: 'Workshops & Metal Fabricators',
          description:
            'Metal workshops generating clean steel offcuts, stainless steel sheets, aluminum profiles, copper wire remnants, or brass turnings can contact us directly to discuss available pricing.',
        },
        {
          code: '03',
          title: 'Contractors & Site Teams',
          description:
            'Have leftover structural steel, rebar cutoffs, heavy iron sections, or non-ferrous scrap from project sites in Dammam, Jubail, or Al Ahsa? Share your material details and location with our team.',
        },
      ],
      coverageEyebrow: 'REGIONAL COVERAGE',
      coverageHeading: 'Serving Dammam, Jubail & Al Ahsa',
      coverageBody:
        'Based in Dammam, Saudi Arabia, our team handles scrap metal inquiries from customers across Dammam, Jubail, and Al Ahsa. View our Service Areas page to start a city-specific WhatsApp inquiry.',
      coverageCta: 'Explore Service Areas',
      materialsHeading: 'Scrap Metals We Purchase',
      materialsBody:
        'Browse our confirmed scrap metal categories below to review common forms and prepare your WhatsApp inquiry.',
      viewMaterialsCta: 'View All Categories',
    },
    whatWeBuy: {
      eyebrow: 'SCRAP METAL CATEGORIES',
      heading: 'What Scrap Metals We Buy',
      lead: 'Scrap Buyer Dammam purchases iron, copper, aluminum, steel, stainless steel, brass, and other scrap metals across Dammam, Jubail, and Al Ahsa.',
      overviewNote:
        'Note: Photographs displayed are representative material examples of each scrap metal category.',
      pricingNoteHeading: 'How Pricing Works',
      pricingNoteBody:
        'Scrap metal prices depend on the type of metal, purity, cleanliness, approximate weight, and prevailing market conditions. Contact us on WhatsApp with photos of your scrap to discuss the available price.',
    },
    serviceAreas: {
      eyebrow: 'SERVICE AREAS',
      heading: 'Serving Dammam, Jubail & Al Ahsa',
      lead: 'Based in Dammam, Saudi Arabia, Scrap Buyer Dammam works with scrap metal sellers across three Eastern Province cities.',
      detailsEyebrow: 'CITY-BY-CITY OVERVIEW',
      detailsHeading: 'Local Scrap Metal Buying Across Three Cities',
      detailsSubtitle:
        'Whether you are in Dammam, Jubail, or Al Ahsa, you can reach our team directly by phone or WhatsApp to discuss your scrap metal and request a competitive price.',
      cityDetails: {
        dammam: {
          summary:
            'Dammam is our home base in Saudi Arabia. We buy iron, copper, aluminum, steel, stainless steel, brass, and other metal scrap from individuals, workshops, and contractors across Dammam.',
          highlights: [
            'Primary base of Scrap Buyer Dammam in Saudi Arabia',
            'Purchases all 7 confirmed ferrous and non-ferrous metal scrap categories',
            'Direct phone and WhatsApp communication to discuss pricing and next steps',
          ],
          ctaLabel: 'WhatsApp for Dammam',
        },
        jubail: {
          summary:
            'We welcome scrap metal inquiries from customers across Jubail. Whether you have structural steel, heavy iron, stainless steel, copper wire, aluminum extrusions, or brass fittings, reach out with photos for a price inquiry.',
          highlights: [
            'Ferrous metals: heavy iron, structural steel, rebar cutoffs, and stainless steel',
            'Non-ferrous metals: bare copper, aluminum profiles, brass valves, and other metals',
            'Share your Jubail location, photos, and approximate weight directly on WhatsApp',
          ],
          ctaLabel: 'WhatsApp for Jubail',
        },
        'al-ahsa': {
          summary:
            'Looking to sell scrap metal in Al Ahsa? Contact Scrap Buyer Dammam directly to share photos and details of your iron, copper, aluminum, steel, stainless steel, brass, or mixed metal scrap.',
          highlights: [
            'Open to individual sellers, workshops, and site scrap inquiries in Al Ahsa',
            'Competitive prices aligned with metal type, condition, quantity, and market rates',
            'Straightforward phone and WhatsApp inquiry process with no middlemen',
          ],
          ctaLabel: 'WhatsApp for Al Ahsa',
        },
      },
      checklistEyebrow: 'BEFORE YOU CONTACT US',
      checklistHeading: 'Helpful Details to Share in Your Inquiry',
      checklistSubtitle:
        'Sharing a few clear details upfront helps our team understand your scrap metal and give you a more relevant price discussion.',
      checklistItems: [
        {
          title: 'Your City',
          description:
            'Let us know whether your scrap metal is located in Dammam, Jubail, or Al Ahsa.',
        },
        {
          title: 'Clear Daylight Photos',
          description:
            'Take one wide photo showing the overall quantity and one close-up showing the metal condition.',
        },
        {
          title: 'Type of Scrap Metal',
          description:
            'Mention whether it is iron, copper, aluminum, steel, stainless steel, brass, or mixed scrap metal.',
        },
        {
          title: 'Approximate Quantity',
          description:
            'Share an estimated weight in kilograms or tons if known — or let us know if you are unsure.',
        },
      ],
      metalsHeading: 'Scrap Metals Purchased in Dammam, Jubail & Al Ahsa',
      metalsBody:
        'Select any material below to learn about accepted forms, pricing factors, and preparation tips before contacting our team.',
      metalsCta: 'Explore All Scrap Categories',
    },
    contact: {
      eyebrow: 'CONTACT US',
      heading: 'Contact Scrap Buyer Dammam',
      lead: 'Have scrap metal to sell in Dammam, Jubail, or Al Ahsa? Reach our team directly by phone or WhatsApp, or prepare your inquiry using the form below.',
      directChannelsHeading: 'Direct Contact Channels',
      phoneCardTitle: 'Call Us Directly',
      phoneCardBody:
        'Speak directly with our team about the type and quantity of scrap metal you wish to sell.',
      whatsappCardTitle: 'Message on WhatsApp',
      whatsappCardBody:
        'Send details and clear photos of your scrap metal on WhatsApp to request a price.',
      areasCardTitle: 'Based in Dammam',
      areasCardBody:
        'Serving customers across Dammam, Jubail, and Al Ahsa in Saudi Arabia.',
      noteText:
        'For any questions regarding logistics, scheduling, or specific metal grades, please contact our team directly via phone or WhatsApp.',
    },
    notFound: {
      code: '404',
      heading: 'Page Not Found',
      description:
        'The page you are looking for does not exist or may have been moved. Return to the homepage or contact Scrap Buyer Dammam directly.',
      backHome: 'Back to Home',
      contactCta: 'Contact Us',
    },
  },
};
