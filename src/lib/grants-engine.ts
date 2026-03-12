// GrantScout — Grant Discovery Engine
// Federal + State grants with real program names, agencies, and award ranges

export interface Grant {
  id: string
  name: string
  agency: string
  type: 'federal' | 'state'
  state?: string
  category: string
  awardMin: number
  awardMax: number
  deadline?: string
  deadlineType: 'rolling' | 'fixed' | 'quarterly' | 'annual'
  eligibility: string[]
  description: string
  url: string
  matchScore?: number
  matchReasons?: string[]
  tags: string[]
}

export interface BusinessProfile {
  industry: string
  state: string
  employees: number
  revenue: number
  yearFounded: number
  isWomanOwned: boolean
  isMinorityOwned: boolean
  isVeteranOwned: boolean
  isRural: boolean
  hasRD: boolean
  isExporting: boolean
  isManufacturing: boolean
}

// ===== FEDERAL GRANTS =====
const federalGrants: Grant[] = [
  {
    id: 'sbir-phase1',
    name: 'SBIR Phase I',
    agency: 'Small Business Administration (SBA)',
    type: 'federal',
    category: 'Research & Development',
    awardMin: 50000,
    awardMax: 275000,
    deadlineType: 'quarterly',
    eligibility: ['<500 employees', 'US-owned', 'For-profit', 'R&D activity'],
    description: 'Small Business Innovation Research program funds early-stage R&D for technologies with commercial potential. 11 federal agencies participate with combined $4B+ annually.',
    url: 'https://www.sbir.gov/about',
    tags: ['rd', 'tech', 'innovation', 'startup']
  },
  {
    id: 'sbir-phase2',
    name: 'SBIR Phase II',
    agency: 'Small Business Administration (SBA)',
    type: 'federal',
    category: 'Research & Development',
    awardMin: 500000,
    awardMax: 1500000,
    deadlineType: 'quarterly',
    eligibility: ['Phase I awardee', '<500 employees', 'US-owned'],
    description: 'Continuation funding for SBIR Phase I awardees to develop prototypes and advance commercialization. Average award $750K over 2 years.',
    url: 'https://www.sbir.gov/about',
    tags: ['rd', 'tech', 'innovation', 'growth']
  },
  {
    id: 'sttr-phase1',
    name: 'STTR Phase I',
    agency: 'Small Business Administration (SBA)',
    type: 'federal',
    category: 'Research & Development',
    awardMin: 50000,
    awardMax: 275000,
    deadlineType: 'quarterly',
    eligibility: ['<500 employees', 'US-owned', 'University/research partner'],
    description: 'Small Business Technology Transfer program requires collaboration with a research institution. Ideal for spin-outs and university partnerships.',
    url: 'https://www.sbir.gov/about',
    tags: ['rd', 'tech', 'university', 'partnership']
  },
  {
    id: 'sba-community-advantage',
    name: 'SBA Community Advantage Loan',
    agency: 'Small Business Administration (SBA)',
    type: 'federal',
    category: 'Capital Access',
    awardMin: 50000,
    awardMax: 350000,
    deadlineType: 'rolling',
    eligibility: ['Underserved market', '<$5M revenue', 'Cannot qualify for traditional SBA 7(a)'],
    description: 'Mission-focused lending for businesses in underserved communities. Lower barriers than traditional SBA loans. Includes businesses owned by women, minorities, and veterans.',
    url: 'https://www.sba.gov/funding-programs/loans',
    tags: ['capital', 'underserved', 'minority', 'woman', 'veteran']
  },
  {
    id: 'usda-rbeg',
    name: 'USDA Rural Business Enterprise Grant',
    agency: 'USDA Rural Development',
    type: 'federal',
    category: 'Rural Development',
    awardMin: 10000,
    awardMax: 500000,
    deadlineType: 'annual',
    eligibility: ['Rural area (<50K population)', 'Small business', 'Creates rural jobs'],
    description: 'Grants for rural small businesses and cooperatives to develop or finance small and emerging businesses. Covers training, planning, and equipment.',
    url: 'https://www.rd.usda.gov/programs-services/business-programs',
    tags: ['rural', 'development', 'equipment', 'training']
  },
  {
    id: 'usda-vapg',
    name: 'USDA Value-Added Producer Grant',
    agency: 'USDA Rural Development',
    type: 'federal',
    category: 'Agriculture',
    awardMin: 15000,
    awardMax: 250000,
    deadlineType: 'annual',
    eligibility: ['Agricultural producer', 'Value-added processing', 'Rural area preferred'],
    description: 'Helps agricultural producers enter value-added activities (processing, marketing, farm-based renewable energy). Planning grants up to $75K, working capital up to $250K.',
    url: 'https://www.rd.usda.gov/programs-services/business-programs/value-added-producer-grants',
    tags: ['agriculture', 'food', 'rural', 'processing']
  },
  {
    id: 'eda-build-back',
    name: 'EDA Public Works & Economic Development',
    agency: 'Economic Development Administration (EDA)',
    type: 'federal',
    category: 'Economic Development',
    awardMin: 100000,
    awardMax: 3000000,
    deadlineType: 'rolling',
    eligibility: ['Creates jobs', 'Economic development area', 'Infrastructure or business support'],
    description: 'Funds construction, renovation, and equipment for economic development projects. Focuses on job creation and retention in economically distressed areas.',
    url: 'https://www.eda.gov/funding/programs',
    tags: ['infrastructure', 'jobs', 'development', 'construction']
  },
  {
    id: 'step-grant',
    name: 'State Trade Expansion Program (STEP)',
    agency: 'Small Business Administration (SBA)',
    type: 'federal',
    category: 'Export & Trade',
    awardMin: 2000,
    awardMax: 15000,
    deadlineType: 'annual',
    eligibility: ['<500 employees', 'Exporting or ready to export', 'Applied through state SBDC'],
    description: 'Reimburses costs of export activities: trade shows, international marketing, compliance testing, translation services. Applied through your state SBDC office.',
    url: 'https://www.sba.gov/funding-programs/grants/state-trade-expansion-program-step',
    tags: ['export', 'trade', 'international', 'marketing']
  },
  {
    id: 'doe-sbv',
    name: 'DOE Small Business Vouchers',
    agency: 'Department of Energy (DOE)',
    type: 'federal',
    category: 'Clean Energy',
    awardMin: 50000,
    awardMax: 400000,
    deadlineType: 'quarterly',
    eligibility: ['<500 employees', 'Clean energy technology', 'US-based'],
    description: 'Provides small clean-energy businesses with access to DOE national laboratory expertise and facilities. Covers technical assistance, testing, and validation.',
    url: 'https://www.energy.gov/eere/technology-to-market/small-business-vouchers',
    tags: ['energy', 'clean', 'tech', 'laboratory', 'green']
  },
  {
    id: 'amber-grant',
    name: 'Amber Grant for Women',
    agency: 'WomensNet',
    type: 'federal',
    category: 'Women-Owned',
    awardMin: 10000,
    awardMax: 25000,
    deadlineType: 'rolling',
    eligibility: ['Woman-owned business', 'US-based'],
    description: 'Monthly $10K grants to women-owned businesses plus an annual $25K award from the monthly winners. One of the longest-running women\'s business grants.',
    url: 'https://ambergrantsforwomen.com/',
    tags: ['woman', 'startup', 'monthly']
  },
  {
    id: 'vetbiz-boost',
    name: 'Veteran Business Outreach Center',
    agency: 'Small Business Administration (SBA)',
    type: 'federal',
    category: 'Veteran-Owned',
    awardMin: 5000,
    awardMax: 50000,
    deadlineType: 'rolling',
    eligibility: ['Veteran-owned', 'Service-disabled veteran', 'US-based'],
    description: 'Provides training, counseling, and funding assistance to veteran entrepreneurs through VBOCs. Includes startup grants and transition assistance for active-duty members.',
    url: 'https://www.sba.gov/business-guide/grow-your-business/veteran-owned-businesses',
    tags: ['veteran', 'training', 'startup']
  },
  {
    id: 'nist-mep',
    name: 'NIST Manufacturing Extension Partnership',
    agency: 'National Institute of Standards & Technology (NIST)',
    type: 'federal',
    category: 'Manufacturing',
    awardMin: 10000,
    awardMax: 200000,
    deadlineType: 'rolling',
    eligibility: ['Manufacturer', '<500 employees', 'US-based'],
    description: 'Technical assistance and grants for small/mid-sized manufacturers to improve productivity, adopt new technologies, reduce costs, and develop new markets. Centers in all 50 states.',
    url: 'https://www.nist.gov/mep',
    tags: ['manufacturing', 'tech', 'productivity', 'training']
  },
]

// ===== STATE GRANTS =====
const stateGrants: Grant[] = [
  // CALIFORNIA
  {
    id: 'ca-ibank-sb',
    name: 'California IBank Small Business Finance Center',
    agency: 'California Infrastructure & Economic Development Bank',
    type: 'state',
    state: 'CA',
    category: 'Capital Access',
    awardMin: 5000,
    awardMax: 500000,
    deadlineType: 'rolling',
    eligibility: ['CA-based', '<750 employees', 'Operating in California'],
    description: 'Loan guarantees and direct loans for small businesses that can\'t access traditional bank financing. Covers working capital, equipment, and facility improvements.',
    url: 'https://ibank.ca.gov/small-business-finance-center/',
    tags: ['capital', 'loan', 'equipment']
  },
  {
    id: 'ca-go-biz',
    name: 'California GO-Biz Grants',
    agency: 'Governor\'s Office of Business and Economic Development',
    type: 'state',
    state: 'CA',
    category: 'Economic Development',
    awardMin: 5000,
    awardMax: 100000,
    deadlineType: 'annual',
    eligibility: ['CA-based', 'Small business', 'Priority: underserved communities'],
    description: 'Various grant programs through GO-Biz including the California Small Business COVID-19 Relief Grant Program successor programs. Focus on underserved and rural businesses.',
    url: 'https://business.ca.gov/advantages/small-business-resources/',
    tags: ['development', 'underserved', 'startup']
  },
  {
    id: 'ca-calcompetes',
    name: 'California Competes Tax Credit',
    agency: 'Governor\'s Office of Business and Economic Development',
    type: 'state',
    state: 'CA',
    category: 'Job Creation',
    awardMin: 20000,
    awardMax: 5000000,
    deadlineType: 'quarterly',
    eligibility: ['CA-based or relocating to CA', 'Creating new full-time jobs', 'Capital investment'],
    description: 'Income tax credit for businesses creating new jobs in California. Negotiated based on jobs created, wages, investment, and strategic importance. Average award ~$240K.',
    url: 'https://business.ca.gov/california-competes-tax-credit/',
    tags: ['jobs', 'tax_credit', 'growth', 'relocation']
  },
  // NEW YORK
  {
    id: 'ny-esd-grants',
    name: 'Empire State Development Grants',
    agency: 'Empire State Development',
    type: 'state',
    state: 'NY',
    category: 'Economic Development',
    awardMin: 25000,
    awardMax: 500000,
    deadlineType: 'rolling',
    eligibility: ['NY-based', 'Job creation/retention', 'Capital investment'],
    description: 'Multiple grant programs through ESD including Excelsior Jobs Program, Regional Economic Development Council awards, and industry-specific initiatives.',
    url: 'https://esd.ny.gov/doing-business-ny',
    tags: ['jobs', 'development', 'capital', 'growth']
  },
  {
    id: 'ny-mwbe',
    name: 'NY MWBE Grant Program',
    agency: 'Empire State Development',
    type: 'state',
    state: 'NY',
    category: 'Minority/Women-Owned',
    awardMin: 10000,
    awardMax: 100000,
    deadlineType: 'annual',
    eligibility: ['NY-based', 'Minority or women-owned', 'Certified MWBE'],
    description: 'Grants and technical assistance for certified Minority & Women-Owned Business Enterprises. Includes capacity building, bonding assistance, and contract readiness.',
    url: 'https://esd.ny.gov/doing-business-ny/mwbe',
    tags: ['minority', 'woman', 'certification', 'capacity']
  },
  // TEXAS
  {
    id: 'tx-enterprise-fund',
    name: 'Texas Enterprise Fund',
    agency: 'Office of the Governor, Economic Development & Tourism',
    type: 'state',
    state: 'TX',
    category: 'Job Creation',
    awardMin: 50000,
    awardMax: 10000000,
    deadlineType: 'rolling',
    eligibility: ['TX-based or relocating', 'Significant job creation', 'Capital investment'],
    description: 'Texas\'s largest "deal-closing" fund. Awards based on job creation, wages, capital investment, and community impact. Designed for competitive relocation/expansion deals.',
    url: 'https://gov.texas.gov/business/page/texas-enterprise-fund',
    tags: ['jobs', 'relocation', 'capital', 'growth']
  },
  {
    id: 'tx-ssbci',
    name: 'Texas SSBCI Small Business Capital',
    agency: 'Texas Economic Development Bank',
    type: 'state',
    state: 'TX',
    category: 'Capital Access',
    awardMin: 25000,
    awardMax: 250000,
    deadlineType: 'rolling',
    eligibility: ['TX-based', '<500 employees', 'Under $10M revenue'],
    description: 'State Small Business Credit Initiative allocating $471M+ for Texas small businesses through loan participation, venture capital, and collateral support programs.',
    url: 'https://gov.texas.gov/business/page/ssbci',
    tags: ['capital', 'loan', 'startup', 'venture']
  },
  // FLORIDA
  {
    id: 'fl-qti',
    name: 'Florida Qualified Target Industry Tax Refund',
    agency: 'Florida Department of Economic Opportunity',
    type: 'state',
    state: 'FL',
    category: 'Job Creation',
    awardMin: 3000,
    awardMax: 12000,
    deadlineType: 'rolling',
    eligibility: ['FL-based', 'Target industry', 'Creating 10+ jobs above avg wage'],
    description: 'Tax refund of $3K-$12K per new job created in qualified target industries (manufacturing, IT, life sciences, finance, etc.). 20% local match required.',
    url: 'https://floridajobs.org/business-growth-and-partnerships/for-businesses-702',
    tags: ['jobs', 'tax_refund', 'target_industry']
  },
  // ILLINOIS
  {
    id: 'il-edge',
    name: 'Illinois EDGE Tax Credit',
    agency: 'Illinois Department of Commerce & Economic Opportunity',
    type: 'state',
    state: 'IL',
    category: 'Job Creation',
    awardMin: 10000,
    awardMax: 2000000,
    deadlineType: 'rolling',
    eligibility: ['IL-based or relocating', 'Creating 25+ full-time jobs (5 for small biz)', 'Investing $5M+ ($1M for small biz)'],
    description: 'Economic Development for a Growing Economy. Income tax credit based on income tax withholdings of new employees. 10-year award term.',
    url: 'https://dceo.illinois.gov/expandrelocate/incentives/edge.html',
    tags: ['jobs', 'tax_credit', 'growth', 'relocation']
  },
  // GEORGIA
  {
    id: 'ga-onesga',
    name: 'Georgia OneGeorgia Authority Grants',
    agency: 'OneGeorgia Authority',
    type: 'state',
    state: 'GA',
    category: 'Rural Development',
    awardMin: 25000,
    awardMax: 500000,
    deadlineType: 'quarterly',
    eligibility: ['GA rural county', 'Job creation', 'Infrastructure or business development'],
    description: 'Equity fund for rural Georgia communities. Awards for infrastructure, business development, and workforce training in Tier 1 and Tier 2 counties.',
    url: 'https://www.onegeorgia.org/',
    tags: ['rural', 'jobs', 'infrastructure', 'development']
  },
  // COLORADO
  {
    id: 'co-oedit',
    name: 'Colorado OEDIT Business Grants',
    agency: 'Office of Economic Development & International Trade',
    type: 'state',
    state: 'CO',
    category: 'Innovation',
    awardMin: 10000,
    awardMax: 250000,
    deadlineType: 'rolling',
    eligibility: ['CO-based', 'Innovation-focused', 'Advanced industries'],
    description: 'Multiple programs: Advanced Industry Accelerator grants ($150K proof-of-concept, $250K early-stage), Startup Colorado rural entrepreneurship support, and AI innovation grants.',
    url: 'https://oedit.colorado.gov/programs-and-funding',
    tags: ['innovation', 'tech', 'ai', 'startup', 'advanced']
  },
  // MASSACHUSETTS
  {
    id: 'ma-mttc',
    name: 'Massachusetts Technology Transfer Center Grants',
    agency: 'Massachusetts Life Sciences Center',
    type: 'state',
    state: 'MA',
    category: 'Life Sciences',
    awardMin: 50000,
    awardMax: 500000,
    deadlineType: 'annual',
    eligibility: ['MA-based', 'Life sciences or biotech', 'Technology commercialization'],
    description: 'Grants for life sciences startups commercializing new technologies. Includes Bits to Bytes, Capital Program, and Accelerator Loan Program.',
    url: 'https://www.masslifesciences.com/programs/',
    tags: ['biotech', 'lifesci', 'tech', 'commercialization']
  },
  // WASHINGTON
  {
    id: 'wa-commerce',
    name: 'Washington Commerce Small Business Grants',
    agency: 'Washington State Department of Commerce',
    type: 'state',
    state: 'WA',
    category: 'Economic Development',
    awardMin: 5000,
    awardMax: 150000,
    deadlineType: 'annual',
    eligibility: ['WA-based', '<50 employees', 'Under $3M revenue'],
    description: 'Various small business grant programs including Community Economic Revitalization Board grants, rural broadband business grants, and workforce development support.',
    url: 'https://www.commerce.wa.gov/growing-the-economy/',
    tags: ['development', 'rural', 'workforce']
  },
  // PENNSYLVANIA
  {
    id: 'pa-ben-franklin',
    name: 'Ben Franklin Technology Partners',
    agency: 'Ben Franklin Technology Development Authority',
    type: 'state',
    state: 'PA',
    category: 'Technology',
    awardMin: 25000,
    awardMax: 500000,
    deadlineType: 'rolling',
    eligibility: ['PA-based', 'Technology company', 'Early-stage or growing'],
    description: 'Pennsylvania\'s technology-based economic development program. Provides funding, mentoring, and business support to startups and growing tech companies across 4 regional offices.',
    url: 'https://benfranklin.org/',
    tags: ['tech', 'startup', 'mentoring', 'venture']
  },
  // OHIO
  {
    id: 'oh-tif',
    name: 'Ohio Technology Investment Fund',
    agency: 'Ohio Development Services Agency',
    type: 'state',
    state: 'OH',
    category: 'Technology',
    awardMin: 25000,
    awardMax: 250000,
    deadlineType: 'annual',
    eligibility: ['OH-based', 'Technology product/service', 'Revenue stage'],
    description: 'Pre-seed and seed funding for Ohio technology companies. Invests alongside private investors. Focuses on companies with products at or near market.',
    url: 'https://development.ohio.gov/business/state-incentives',
    tags: ['tech', 'seed', 'venture', 'startup']
  },
  // MICHIGAN
  {
    id: 'mi-medc',
    name: 'Michigan Economic Development Corporation Grants',
    agency: 'Michigan Economic Development Corporation',
    type: 'state',
    state: 'MI',
    category: 'Manufacturing',
    awardMin: 10000,
    awardMax: 1000000,
    deadlineType: 'rolling',
    eligibility: ['MI-based', 'Manufacturing or tech', 'Job creation commitment'],
    description: 'Multiple programs: Michigan Business Development Program, Pure Michigan Business Connect, Community Revitalization Program. Strong manufacturing focus.',
    url: 'https://www.michiganbusiness.org/',
    tags: ['manufacturing', 'jobs', 'development', 'community']
  },
  // NORTH CAROLINA
  {
    id: 'nc-jdig',
    name: 'North Carolina JDIG (Job Development Investment Grant)',
    agency: 'NC Department of Commerce',
    type: 'state',
    state: 'NC',
    category: 'Job Creation',
    awardMin: 50000,
    awardMax: 5000000,
    deadlineType: 'rolling',
    eligibility: ['NC-based or relocating', 'Creating significant new jobs', 'Above-average wages'],
    description: 'Performance-based grant equal to a portion of state income tax withholdings of new employees. 12-year award term. Tier system based on county economic distress.',
    url: 'https://www.nccommerce.com/grants-incentives',
    tags: ['jobs', 'growth', 'relocation', 'wages']
  },
  // MINNESOTA
  {
    id: 'mn-launch',
    name: 'Minnesota Launch MN Grants',
    agency: 'Minnesota Department of Employment and Economic Development',
    type: 'state',
    state: 'MN',
    category: 'Innovation',
    awardMin: 25000,
    awardMax: 150000,
    deadlineType: 'quarterly',
    eligibility: ['MN-based', 'Early-stage startup', 'Technology or innovation focus'],
    description: 'Startup grants through Launch Minnesota including Innovation Grants, Angel Tax Credit, and Greater Minnesota Business Development grants.',
    url: 'https://mn.gov/deed/business/',
    tags: ['startup', 'innovation', 'angel', 'tech']
  },
  // OREGON
  {
    id: 'or-biz-oregon',
    name: 'Business Oregon Grants & Loans',
    agency: 'Business Oregon',
    type: 'state',
    state: 'OR',
    category: 'Economic Development',
    awardMin: 10000,
    awardMax: 500000,
    deadlineType: 'rolling',
    eligibility: ['OR-based', 'Job creation', 'Capital investment or innovation'],
    description: 'Multiple programs: Oregon Innovation Council grants, Business Retention grants, Oregon Manufacturing Innovation Center support.',
    url: 'https://www.oregon4biz.com/',
    tags: ['development', 'innovation', 'manufacturing', 'retention']
  },
]

// ===== MATCHING ENGINE =====
export function matchGrants(profile: BusinessProfile): Grant[] {
  const allGrants = [...federalGrants, ...stateGrants]
  const matched: Grant[] = []

  for (const grant of allGrants) {
    const reasons: string[] = []
    let score = 0

    // State match for state grants
    if (grant.type === 'state' && grant.state !== profile.state) continue

    // Federal grants — everyone qualifies to apply, boost based on fit
    if (grant.type === 'federal') {
      score += 30 // baseline federal match
    } else {
      score += 40 // state match is strong
      reasons.push(`Located in ${profile.state}`)
    }

    // R&D match
    if (profile.hasRD && grant.tags.includes('rd')) {
      score += 30
      reasons.push('Your R&D activity qualifies')
    }
    if (profile.hasRD && grant.tags.includes('tech')) {
      score += 15
      reasons.push('Technology-focused business')
    }

    // Rural match
    if (profile.isRural && grant.tags.includes('rural')) {
      score += 25
      reasons.push('Rural location qualifies')
    }

    // Demographics
    if (profile.isWomanOwned && grant.tags.includes('woman')) {
      score += 25
      reasons.push('Woman-owned business qualifies')
    }
    if (profile.isMinorityOwned && grant.tags.includes('minority')) {
      score += 25
      reasons.push('Minority-owned business qualifies')
    }
    if (profile.isVeteranOwned && grant.tags.includes('veteran')) {
      score += 25
      reasons.push('Veteran-owned business qualifies')
    }

    // Export
    if (profile.isExporting && grant.tags.includes('export')) {
      score += 25
      reasons.push('Exporting activity qualifies')
    }

    // Manufacturing
    if (profile.isManufacturing && grant.tags.includes('manufacturing')) {
      score += 25
      reasons.push('Manufacturing business qualifies')
    }

    // Size match
    if (profile.employees < 500 && grant.eligibility.some(e => e.includes('<500'))) {
      score += 10
      reasons.push('Under 500 employees')
    }
    if (profile.employees < 50) {
      score += 5 // extra boost for very small
    }

    // Innovation/startup
    const businessAge = new Date().getFullYear() - profile.yearFounded
    if (businessAge < 5 && grant.tags.includes('startup')) {
      score += 20
      reasons.push('Early-stage business')
    }

    // Industry matches
    const industryMap: Record<string, string[]> = {
      'technology': ['tech', 'innovation', 'ai', 'startup'],
      'manufacturing': ['manufacturing', 'productivity'],
      'healthcare': ['biotech', 'lifesci'],
      'agriculture': ['agriculture', 'food', 'rural'],
      'construction': ['infrastructure', 'jobs'],
      'retail': ['development', 'community'],
      'food_service': ['food', 'community'],
      'professional_services': ['innovation', 'tech'],
      'clean_energy': ['energy', 'clean', 'green'],
    }
    const industryTags = industryMap[profile.industry] || []
    for (const tag of industryTags) {
      if (grant.tags.includes(tag)) {
        score += 15
        reasons.push(`Matches your ${profile.industry.replace('_', ' ')} industry`)
        break
      }
    }

    // Job creation potential
    if (grant.tags.includes('jobs') && profile.employees > 5) {
      score += 10
      reasons.push('Job creation potential')
    }

    // Capital/growth
    if (grant.tags.includes('capital') && profile.revenue < 5000000) {
      score += 15
      reasons.push('Revenue under $5M — capital program eligible')
    }

    // Only include grants with meaningful match
    if (score >= 40) {
      matched.push({
        ...grant,
        matchScore: Math.min(score, 100),
        matchReasons: [...new Set(reasons)].slice(0, 4),
      })
    }
  }

  // Sort by match score
  return matched.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
}

// ===== OPPORTUNITY CALCULATOR =====
export function calculateOpportunity(grants: Grant[]): {
  totalMin: number
  totalMax: number
  grantCount: number
  topCategory: string
  avgMatchScore: number
} {
  const totalMin = grants.reduce((sum, g) => sum + g.awardMin, 0)
  const totalMax = grants.reduce((sum, g) => sum + g.awardMax, 0)
  const avgMatchScore = grants.length > 0
    ? Math.round(grants.reduce((sum, g) => sum + (g.matchScore || 0), 0) / grants.length)
    : 0

  // Find top category
  const catCounts: Record<string, number> = {}
  grants.forEach(g => {
    catCounts[g.category] = (catCounts[g.category] || 0) + 1
  })
  const topCategory = Object.entries(catCounts)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || 'General'

  return { totalMin, totalMax, grantCount: grants.length, topCategory, avgMatchScore }
}

// Demo profile
export const demoProfile: BusinessProfile = {
  industry: 'technology',
  state: 'CA',
  employees: 12,
  revenue: 850000,
  yearFounded: 2023,
  isWomanOwned: true,
  isMinorityOwned: false,
  isVeteranOwned: false,
  isRural: false,
  hasRD: true,
  isExporting: false,
  isManufacturing: false,
}

export const ALL_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'
]

export const INDUSTRIES = [
  { value: 'technology', label: 'Technology / Software' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'healthcare', label: 'Healthcare / Biotech' },
  { value: 'agriculture', label: 'Agriculture / Food Production' },
  { value: 'construction', label: 'Construction' },
  { value: 'retail', label: 'Retail' },
  { value: 'food_service', label: 'Restaurant / Food Service' },
  { value: 'professional_services', label: 'Professional Services / Consulting' },
  { value: 'clean_energy', label: 'Clean Energy / Environmental' },
  { value: 'real_estate', label: 'Real Estate' },
  { value: 'transportation', label: 'Transportation / Logistics' },
  { value: 'education', label: 'Education / Training' },
  { value: 'media', label: 'Media / Entertainment' },
  { value: 'nonprofit', label: 'Nonprofit / Social Enterprise' },
]
