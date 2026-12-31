/* ==========================================================================
   INTISHAAR STORE — Shared Prototype State Engine (localStorage)
   Modeled directly on intishaar_db: brand, campaign, car, driver, location
   ========================================================================== */

window.IntishaarStore = (() => {
  const STORAGE_KEY = 'intishaar_platform_v2';

  const DEFAULT_DATA = {
    campaigns: [
      {
        camp_id: 'CMP-101',
        brand_name: 'Sudatel 5G Launch',
        title: 'Khartoum Diamond Airport & City Blitz',
        tagline: '5G Everywhere — Faster Than Ever',
        format: '360° Full Wrap + Digital Top',
        coverage: '360',
        packageName: 'Diamond Campaign',
        cars_num: 60,
        months: 3,
        area: ['Khartoum Airport', 'Nile St / CBD', 'Kafouri & Bahri', 'Afra / Arkaweet'],
        daily_cap: 55000,
        impressions: 1842600,
        distance_km: 41280,
        budget_usd: 28800,
        cpm: 1.56,
        ble_retargeting: true,
        airport_screens: true,
        swarm_enabled: true,
        primaryColor: '#1E4B8F',
        accentColor: '#FDC632',
        status: 'Active',
        lift_web: '+34%',
        lift_footfall: '+26%',
        lift_app: '+41%',
        created_at: '2026-11-15',
      },
      {
        camp_id: 'CMP-102',
        brand_name: 'Rayis Pay FinTech',
        title: 'Golden Commuter & University Push',
        tagline: 'Zero-Fee Instant Transfers',
        format: '270° Partial Wrap',
        coverage: '270',
        packageName: 'Golden Campaign',
        cars_num: 30,
        months: 2,
        area: ['Nile St / CBD', 'University District', 'Afra / Arkaweet'],
        daily_cap: 32000,
        impressions: 794300,
        distance_km: 19450,
        budget_usd: 11400,
        cpm: 1.44,
        ble_retargeting: true,
        airport_screens: false,
        swarm_enabled: false,
        primaryColor: '#6D28D9',
        accentColor: '#EE2B7A',
        status: 'Active',
        lift_web: '+28%',
        lift_footfall: '+19%',
        lift_app: '+52%',
        created_at: '2026-12-01',
      },
      {
        camp_id: 'CMP-103',
        brand_name: 'SITEX Tech Expo',
        title: 'SITEX Opening Week Swarm Takeover',
        tagline: 'Visit Hall A — Live Demos All Week',
        format: '180° Side Panels + Swarm',
        coverage: '180',
        packageName: 'Event Swarm',
        cars_num: 25,
        months: 1,
        area: ['Khartoum Airport', 'Nile St / CBD', 'Exhibition Grounds'],
        daily_cap: 28000,
        impressions: 412900,
        distance_km: 8940,
        budget_usd: 6250,
        cpm: 1.51,
        ble_retargeting: false,
        airport_screens: true,
        swarm_enabled: true,
        primaryColor: '#0F766E',
        accentColor: '#FDC632',
        status: 'Scheduled Swarm',
        lift_web: '+47%',
        lift_footfall: '+63%',
        lift_app: '+22%',
        created_at: '2026-12-18',
      },
    ],
    driverProfile: {
      driver_id: 'DRV-408',
      full_name: 'Ahmed Mansour',
      phone: '+249 923 033 349',
      sector: 'Airport Taxi',
      car_model: 'Hyundai Accent 2021',
      plate_num: 'KH-48219',
      home_area: 'Kafouri, Khartoum North',
      verified: true,
      beacon_id: 'D15N-8842A',
      active_campaign_id: 'CMP-101',
      active_wrap: '360° Full Wrap',
      total_earned_usd: 1140,
      month_earned_usd: 342.5,
      month_km: 1486,
      online: false,
      payouts: [
        { date: '2026-12-01', campaign: 'Sudatel 5G Launch', km: 1620, bonus: '$45 Swarm', amount: '$395.00', status: 'Paid' },
        { date: '2026-11-01', campaign: 'Sudatel 5G Launch', km: 1510, bonus: '$30 Airport', amount: '$368.00', status: 'Paid' },
        { date: '2026-10-01', campaign: 'Rayis Pay FinTech', km: 1380, bonus: '$25 Peak', amount: '$312.00', status: 'Paid' },
      ],
    },
    marketplaceOffers: [
      {
        id: 'OFF-1',
        camp_id: 'CMP-101',
        brand: 'Sudatel 5G Launch',
        wrap: '360° Full Wrap + Digital Top',
        payoutRange: '$320 – $480 / mo',
        zones: 'Airport Rd, Nile St, Kafouri',
        swarmBonus: '+$25 / Swarm event',
        slotsLeft: 4,
        color: '#1E4B8F',
      },
      {
        id: 'OFF-2',
        camp_id: 'CMP-102',
        brand: 'Rayis Pay FinTech',
        wrap: '270° Partial Wrap',
        payoutRange: '$210 – $310 / mo',
        zones: 'Downtown, University, Afra Mall',
        swarmBonus: '+$18 / Peak zone',
        slotsLeft: 7,
        color: '#6D28D9',
      },
      {
        id: 'OFF-3',
        camp_id: 'CMP-103',
        brand: 'SITEX Tech Expo',
        wrap: '180° Side Panels + Event Swarm',
        payoutRange: '$185 – $290 / mo',
        zones: 'Exhibition Grounds, Airport Rd',
        swarmBonus: '+$40 / Expo Weekend',
        slotsLeft: 9,
        color: '#0F766E',
      },
      {
        id: 'OFF-4',
        camp_id: 'CMP-104',
        brand: 'Greater Khartoum POI Field Census',
        wrap: 'Field Data Collection Mission (GPS + Photos)',
        payoutRange: '$45 / zone ($360+ / mo)',
        zones: 'Kafouri, Bahri, Omdurman, Afra',
        swarmBonus: '+$15 / 50 verified POIs',
        slotsLeft: 6,
        color: '#0F9D58',
      },
    ],
    inquiries: [],
  };

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        save(DEFAULT_DATA);
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore private browsing storage limits
    }
  }

  return {
    getAll() {
      return load();
    },
    getCampaigns() {
      return load().campaigns;
    },
    addCampaign(camp) {
      const data = load();
      const newCamp = {
        camp_id: 'CMP-' + (1 + Math.max(100, ...data.campaigns.map((c) => +String(c.camp_id).slice(4) || 0), 104)),
        impressions: camp.cars_num * 14200,
        distance_km: camp.cars_num * 310,
        status: 'Active',
        lift_web: '+31%',
        lift_footfall: '+24%',
        lift_app: '+38%',
        created_at: new Date().toISOString().slice(0, 10),
        ...camp,
      };
      data.campaigns.unshift(newCamp);
      // Also expose it in the driver marketplace!
      data.marketplaceOffers.unshift({
        id: 'OFF-' + Date.now(),
        camp_id: newCamp.camp_id,
        brand: newCamp.brand_name,
        wrap: newCamp.format,
        payoutRange: newCamp.coverage === '360' ? '$290 – $460 / mo' : newCamp.coverage === '270' ? '$200 – $300 / mo' : '$165 – $255 / mo',
        zones: (newCamp.area || ['Khartoum Metro']).join(', '),
        swarmBonus: newCamp.swarm_enabled ? '+$30 / Swarm surge' : '+$15 / Peak zone',
        slotsLeft: Math.min(12, newCamp.cars_num),
        color: newCamp.primaryColor || '#1E4B8F',
      });
      save(data);
      return newCamp;
    },
    getDriver() {
      return load().driverProfile;
    },
    updateDriver(patch) {
      const data = load();
      data.driverProfile = { ...data.driverProfile, ...patch };
      save(data);
      return data.driverProfile;
    },
    addInquiry(inq) {
      const data = load();
      data.inquiries.unshift({ id: 'INQ-' + Date.now(), date: new Date().toISOString(), ...inq });
      save(data);
    },
    reset() {
      save(DEFAULT_DATA);
      return load();
    },
  };
})();
