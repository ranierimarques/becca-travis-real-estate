export interface FaqSource {
  label: string
  url: string
}

export interface FaqItem {
  question: string
  answer: string
  sources: FaqSource[]
  topics: string[]
}

export const huntsvilleFaq: FaqItem[] = [
  {
    "question": "Why has a Huntsville house been listed for 90 days? Is something wrong?",
    "answer": "Start with the listing history. Was the house available for the full 90 days, or did it go under contract and come back? Ask what changed, which repairs were documented and whether the seller adjusted the price. Compare recent sales with similar condition and location before deciding what to offer. Time on the market alone cannot tell you why a sale fell through.",
    "sources": [
      {
        "label": "Check local market context",
        "url": "/market-brief"
      }
    ],
    "topics": [
      "days",
      "on",
      "market",
      "stale",
      "listing",
      "price",
      "reduction"
    ]
  },
  {
    "question": "My Huntsville home has showings but no offers. Should I lower the price?",
    "answer": "Ask your agent for three numbers from the same two weeks. How many visits did you have, how many buyers returned, and how many competing homes went under contract? If buyers repeatedly mention the same repair, get an estimate. Compare fixing it with offering a credit or changing the price. If there were hardly any visits, check showing access, the first photo and which competing homes appear at your price first.",
    "sources": [
      {
        "label": "Review the seller preparation checklist",
        "url": "/listing-planner"
      }
    ],
    "topics": [
      "seller",
      "showings",
      "no",
      "offers",
      "price",
      "cut"
    ]
  },
  {
    "question": "How much more would an agent need to sell my home for to beat my FSBO plan?",
    "answer": "Suppose you expect $400,000 on your own and $4,000 in selling costs. That leaves $396,000 before costs common to both options. If listing would cost $14,000 in total, a $410,000 sale ties your result. Ask for a written breakdown and recalculate any percentage fees at the new price. These numbers are examples. Try your own figures below.",
    "sources": [
      {
        "label": "Calculate your break-even sale price",
        "url": "/fsbo-huntsville-al"
      }
    ],
    "topics": [
      "seller",
      "by",
      "owner",
      "net",
      "proceeds",
      "listing"
    ]
  },
  {
    "question": "Can I check a new build in Madison or Huntsville before the drywall goes up?",
    "answer": "Ask the builder in writing before signing. Can your own inspector visit before drywall, before closing and after repairs? Who gives notice, and how many days will you have to arrange each visit? For the final walkthrough, bring your repair list and ask who will confirm each fix. Take photos only with permission and keep the builder’s written responses.",
    "sources": [
      {
        "label": "Plan inspection and closing tasks",
        "url": "/north-alabama-closing-checklist"
      }
    ],
    "topics": [
      "pre-drywall",
      "inspection",
      "blue",
      "tape",
      "builder",
      "walkthrough"
    ]
  },
  {
    "question": "I work at Redstone Arsenal and my partner works at Cummings Research Park. Which home saves us time?",
    "answer": "Compare the whole week. Say one house saves you 12 minutes each way on five workdays but adds 15 minutes each way to your partner’s two office days. You save 120 minutes and your partner adds 60. That house saves one hour a week together. Check whether either trip still conflicts with pickup or an early shift. Use your own weekday times and keep gate and workplace details private.",
    "sources": [
      {
        "label": "Compare two work destinations",
        "url": "/move-tools#compare"
      }
    ],
    "topics": [
      "relocation",
      "commute",
      "FBI",
      "DoD",
      "two",
      "jobs"
    ]
  },
  {
    "question": "I am buying from out of state. What should I ask to see on a live video tour?",
    "answer": "Ask for one continuous walk from the parking spot to the front door, then through the rooms you use most. Ask the person filming to pause so you can hear traffic, show the view from a seated position and describe steps and thresholds aloud. Request a written or spoken summary if you prefer. Plan an independent inspection for issues a video cannot resolve.",
    "sources": [
      {
        "label": "Plan a two-day visit",
        "url": "/jetplex-and-redstone-relocation"
      }
    ],
    "topics": [
      "remote",
      "relocation",
      "virtual",
      "tours",
      "accessibility"
    ]
  },
{"question": "How close is a home to the FBI campus at Redstone Arsenal?", "answer": "A distance to the installation boundary can be misleading. Compare the route to your authorized entrance at your usual travel time, then allow for entry and the drive inside. You can keep your work destination private.", "sources": [{"label": "FBI at Redstone", "url": "https://www.fbi.gov/about/huntsville"}], "topics": ["relocation", "Huntsville"]},
{"question": "How do I get preapproved before moving to Huntsville?", "answer": "Ask lenders which income records they need for your new position and how they handle a future start date. Share documents through the lender\u2019s secure portal. Compare quotes using the same loan amount and down payment.", "sources": [{"label": "Compare loan offers", "url": "/mortgage-offer-comparison"}], "topics": ["relocation", "Huntsville"]},
{"question": "What should I budget for closing costs?", "answer": "Ask for a Loan Estimate for your price and loan type. Compare total closing costs and estimated cash to close separately. For example, a $9,000 closing cost estimate on a $300,000 home equals 3%. That example is not a local average.", "sources": [{"label": "Compare lender estimates", "url": "/mortgage-offer-comparison"}], "topics": ["relocation", "Huntsville"]},
{"question": "When should I start looking if my start date is fixed?", "answer": "Work backward from the day you need keys. Allow time for lender approval, inspections, appraisal and closing. If your reporting date comes first, compare temporary housing with the cost of overlapping a lease and a mortgage.", "sources": [{"label": "Plan a move", "url": "/jetplex-and-redstone-relocation"}], "topics": ["relocation", "Huntsville"]},
{"question": "Which areas should I compare for a Cummings Research Park commute?", "answer": "Start with Madison, Village of Providence and Downtown Huntsville. Test each route from the property, check the assigned school with the district and compare nearby parks and daily errands. Ask for recent closed sales of similar homes within your budget.", "sources": [{"label": "Compare area guides", "url": "/areas"}], "topics": ["relocation", "Huntsville"]},
  {
    question: 'Do homes in Huntsville have basements?',
    answer:
      'You can find homes with basements, crawlspaces, and slab foundations in the Huntsville area. The foundation depends on the specific lot, design, and construction. Ask about the foundation and drainage for the exact home, then have an independent inspector evaluate moisture, grading, and any crawlspace or basement before you commit.',
    sources: [
      {
        label: 'Huntsville GIS maps and property data',
        url: 'https://www.huntsvilleal.gov/development/building-construction/gis/',
      },
    ],
    topics: ['homes', 'foundation', 'inspection', 'basements'],
  },
  {
    question: 'How should I compare home builders around Huntsville?',
    answer:
      'Compare the written price, lot premium, included features, allowances, estimated completion, warranty, association costs, and inspection terms. Ask for any financing or closing-cost incentive in writing and read its conditions. If you want representation, talk with your agent before registering at a model home. Builder inventory and incentives change, so confirm current terms directly.',
    sources: [
      {
        label: 'Alabama Real Estate Commission consumer information',
        url: 'https://arec.alabama.gov/pages/consumer/information/consumerinformation.aspx',
      },
      {
        label: 'Consumer Financial Protection Bureau home buying tools',
        url: 'https://www.consumerfinance.gov/owning-a-home/',
      },
    ],
    topics: ['builders', 'new construction', 'representation'],
  },
  {
    question: 'Which county is a Huntsville address in?',
    answer:
      'The Huntsville area includes addresses in Madison, Limestone, and Morgan counties. City limits, county lines, school districts, and utility service areas do not always match. Check the parcel and confirm the county, taxing district, school assignment, and service providers for the exact address before making a decision.',
    sources: [
      {
        label: 'City of Huntsville GIS and boundary maps',
        url: 'https://www.huntsvilleal.gov/development/building-construction/gis/',
      },
      {
        label: 'Madison County school zone lookup',
        url: 'https://www.mcssk12.org/our-schools/school-zones',
      },
      {
        label: 'Madison City Schools attendance zones',
        url: 'https://www.madisoncity.k12.al.us/school-zones-2',
      },
    ],
    topics: ['county', 'school', 'utilities', 'property tax'],
  },
  {
    question: 'When are Alabama property taxes due, and how do I estimate them?',
    answer:
      'Alabama property taxes are due October 1 and become delinquent January 1. Your bill may differ from the current owner’s because assessed value, tax district, classification, millage, and exemptions can differ. Check the parcel with the applicable county revenue office and ask about homestead eligibility.',
    sources: [
      {
        label: 'Alabama Department of Revenue property tax timetable',
        url: 'https://www.revenue.alabama.gov/faqs/what-is-the-timetable-for-property-taxes/',
      },
      {
        label: 'Madison County tax estimator and parcel information',
        url: 'https://www.madisoncountyal.gov/departments/tax-assessor/estimate-taxes',
      },
      {
        label: 'Alabama Department of Revenue homestead exemptions',
        url: 'https://www.revenue.alabama.gov/property-tax/homestead-exemptions/',
      },
    ],
    topics: ['tax', 'homestead', 'closing', 'property tax'],
  },
  {
    question: 'Does Huntsville get tornadoes, and should I look for a storm shelter?',
    answer:
      'North Alabama can experience severe thunderstorms and tornado warnings. Shelter options differ by home. Ask whether a storm shelter or safe room is present, where it is, and whether its installation and condition can be documented. Review the local warning and shelter guidance, and do not treat a neighborhood-wide statement as proof that a particular home has a shelter.',
    sources: [
      {
        label: 'National Weather Service Huntsville severe weather safety',
        url: 'https://www.weather.gov/hun/svrwx_safety',
      },
      {
        label: 'FEMA safe room guidance',
        url: 'https://www.fema.gov/emergency-managers/risk-management/safe-rooms',
      },
    ],
    topics: ['weather', 'tornado', 'storm shelter', 'safety'],
  },
  {
    question:
      'How should I compare Huntsville with Birmingham, Atlanta, Nashville, or Chattanooga?',
    answer:
      'Start with the places you expect to visit, your work location, and how often you will travel. Compare routes from the actual home address at the times you expect to drive. A general city-to-city estimate cannot predict traffic, road work, or the time from a particular neighborhood.',
    sources: [
      {
        label: 'City of Huntsville transportation and GIS resources',
        url: 'https://www.huntsvilleal.gov/development/building-construction/gis/',
      },
    ],
    topics: ['commute', 'relocation', 'regional comparison'],
  },
  {
    question: 'What does Alabama caveat emptor mean for a home buyer?',
    answer:
      'Alabama generally applies caveat emptor to resale homes, and state law does not generally require a standard seller disclosure form for an existing home. Courts recognize limited exceptions, including a direct inquiry about a material condition and certain known, non-obvious health or safety defects. Contract language and the facts matter. I help buyers ask for available written property information and insurance-claim records, then arrange independent inspections such as roof, crawlspace, and radon checks when appropriate. A seller disclosure form does not replace your own due diligence.',
    sources: [
      {
        label: 'Alabama Real Estate Commission caveat emptor guidance',
        url: 'https://arec.alabama.gov/pages/consumer/information/consumerinformation.aspx',
      },
    ],
    topics: ['buyer beware', 'caveat emptor', 'inspection', 'disclosure'],
  },
  {
    question:
      'How do a purchase agreement and walk-through handle utilities and attached items?',
    answer:
      'The exact signed purchase agreement and any addenda control which fixtures remain and who must keep utilities on through the walk-through and closing. List any expected exclusions in writing. The form version and negotiated terms matter, so ask your agent or an attorney to explain unclear language before signing.',
    sources: [
      {
        label: 'Alabama Real Estate Commission consumer information',
        url: 'https://arec.alabama.gov/pages/consumer/information/consumerinformation.aspx',
      },
    ],
    topics: ['contract', 'seller', 'utilities', 'fixtures'],
  },
  {
    question:
      'Can a VA disability rating waive the VA loan funding fee, and what is a loan recast?',
    answer:
      'Some borrowers are exempt from the VA funding fee, including veterans receiving compensation for a service-connected disability and other qualifying borrowers. Ask your lender to verify the funding-fee status shown on your Certificate of Eligibility. If your servicer allows a recast, a qualifying lump-sum principal payment may lower the payment on your existing loan without refinancing. Minimum amounts and fees vary. Closing near month-end can reduce prepaid-interest days, but it does not necessarily reduce total closing costs. Ask the lender for written estimates for the dates you are considering. The Census Bureau estimated 17,932 veterans lived in Huntsville city during 2020 to 2024.',
    sources: [
      {
        label: 'VA funding fee rules and exemptions',
        url: 'https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/',
      },
      {
        label: 'U.S. Census Bureau Huntsville QuickFacts, 2020 to 2024',
        url: 'https://www.census.gov/quickfacts/fact/table/huntsvillecityalabama/VET605223',
      },
    ],
    topics: ['VA loan', 'funding fee', 'veterans', 'recast', 'closing costs'],
  },
  {
    question: 'Which tax and water utility offices should I check after closing?',
    answer:
      'Alabama property taxes are due October 1 and become delinquent January 1. Start with the county revenue office for the parcel record and homestead process. Water, sewer, electric, and gas may be handled by different providers. Madison Utilities provides water and wastewater; Huntsville Utilities provides water, electric, and gas, while Huntsville sewer service is separate. Harvest-Monrovia, Owens Cross Roads, Triana, and Gurley also publish local service information. Confirm each provider for the exact address rather than relying on the mailing city.',
    sources: [
      {
        label: 'Madison County property tax and homestead information',
        url: 'https://www.madisoncountyal.gov/departments/tax-assessor/homestead-exemptions',
      },
      {
        label: 'Limestone County Revenue Commission',
        url: 'https://www.limestonecounty-al.gov/Departments/Revenue-Commission',
      },
      {
        label: 'Morgan County Revenue Commissioner',
        url: 'https://www.morgancountyrevenue.com/',
      },
      {
        label: 'Harvest-Monrovia Water and Sewer Authority',
        url: 'https://hmwater.org/',
      },
      {
        label: 'Owens Cross Roads Water Authority',
        url: 'https://www.owenscrossroadswater.com/',
      },
      {
        label: 'Town of Triana water and sewer services',
        url: 'https://townoftrianaal.gov/PublicWorks.aspx',
      },
      {
        label: 'Madison Utilities',
        url: 'https://www.madisonutilities.org/',
      },
      {
        label: 'Huntsville Utilities',
        url: 'https://www.hsvutil.org/',
      },
      {
        label: 'Town of Gurley services',
        url: 'https://www.townofgurleyal.com/',
      },
    ],
    topics: ['utilities', 'water', 'property tax', 'homestead', 'after closing'],
  },
]

export const faqSearchText = (item: FaqItem) =>
  `${item.question} ${item.answer} ${item.topics.join(' ')}`.toLowerCase()
