require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product = require('./models/Product');

const solaxSeedData = [
  {
    name: 'solax-x1-mini-g4 3kW Single Phase On-Grid Inverter',
    categoryName: 'Inverter',
    stock: 'In Stock',
    description: 'Compact, lightweight 3kW single-phase residential on-grid string inverter with 200% PV oversizing, low start-up voltage, and built-in global MPP scan for maximum solar harvest.',
    features: [
      'Rated Output Power: 3.0 kW (Single-Phase On-Grid)',
      'Up to 200% PV Oversizing & 110% AC Overloading Output',
      'Ultra-low 50V Start-up Voltage for Longer Daily Generation',
      'Max. Efficiency up to 98.0% with Global MPP Scan',
      'IP66 Waterproof & Dustproof Compact Design (5.2 kg)'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796624333/Screenshot_2026-12-07_121819_hyzq18.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626388/x1-mini-g4-_3kW_Single_Ongrid_nnjes0.pdf',
  },
  {
    name: 'solax-x1-boost-g4 5kW Single Phase On-Grid Inverter',
    categoryName: 'Inverter',
    stock: 'In Stock',
    description: 'High-efficiency 5kW dual-MPPT single-phase on-grid inverter engineered for residential rooftops with dual independent strings, smart load management, and 24/7 monitoring.',
    features: [
      'Rated Output Power: 5.0 kW (Single-Phase, Dual MPPT)',
      '200% PV Oversizing & 16A Max. Input Current per String',
      'Max. Efficiency 98.0% with Built-in Shadow Tracking',
      'Type II SPD on Both AC & DC Sides with Optional AFCI',
      'IP66 Protection & Smart EV Charger / Heat Pump Compatibility'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796624333/Screenshot_2026-12-07_121819_hyzq18.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626389/solax-x1-boost-g4-_5kW_single_Ongrid_azza62.pdf',
  },
  {
    name: 'solax-x3-mic-g2 3-15kW Three Phase On-Grid Inverter',
    categoryName: 'Inverter',
    stock: 'In Stock',
    description: 'Versatile 3kW–15kW three-phase commercial and residential string inverter featuring dual MPPT trackers, 98.3% peak efficiency, and intelligent grid support.',
    features: [
      'Power Range: 3kW / 5kW / 10kW / 15kW (Three-Phase On-Grid)',
      'Dual MPPT Trackers with 200% PV Oversizing Support',
      'Peak Efficiency up to 98.3% & 110% Continuous AC Output',
      'IP66 Outdoor Rating with AC/DC Type II Surge Protection',
      'Remote Monitoring & Export Control via SolaX Cloud'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796624456/Screenshot_2026-12-07_120741_cihfne.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626388/Solax_3-15_kW_3phase_Ongrid_dfrnqe.pdf',
  },
  {
    name: 'solax-x3-pro-g2 20kW Three Phase On-Grid Inverter',
    categoryName: 'Inverter',
    stock: 'In Stock',
    description: 'High-yield 20kW three-phase commercial string inverter designed for C&I rooftops with high-power solar modules, 32A MPPT current support, and I-V curve diagnosis.',
    features: [
      'Rated Output Power: 20 kW (Three-Phase Commercial)',
      '32A Max. Input Current per MPPT for High-Power Bifacial Panels',
      '150% PV Oversizing & 110% AC Overloading Capability',
      'Smart I-V Curve Diagnosis & Optional AFCI Arc Protection',
      'IP66 Ingress Protection & Built-in Export Power Control'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796625519/Screenshot_2026-12-07_122136_ek8e2p.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626387/solax-x3-pro-G2-_20kW_Ongrid_dlbiuu.pdf',
  },
  {
    name: 'solax-x1-hyb-lv 3-5kW Single Phase Hybrid Inverter',
    categoryName: 'Inverter',
    stock: 'In Stock',
    description: 'Next-generation 3–5kW single-phase low-voltage hybrid inverter with <4ms UPS-grade backup switching, generator compatibility, and parallel expansion up to 30kW.',
    features: [
      'Power Range: 3.0 kW – 5.0 kW Single-Phase Low-Voltage Hybrid',
      'Ultra-fast <4ms On/Off-Grid Switchover (UPS Level)',
      '200% PV Oversizing & Up to 120A Battery Charge/Discharge',
      'Supports Up to 6 Units in Parallel & Diesel Generator Input',
      'IP65 Weatherproof Enclosure with Smart Time-of-Use Modes'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796625391/Screenshot_2026-12-07_123549_mdi6n3.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626390/solax-x1-hybrid-lv-_3-5_kW_single_hybrid_yd29nw.pdf',
  },
  {
    name: 'solax-x3-neo-lv 10-20kW Three Phase Hybrid Inverter',
    categoryName: 'Inverter',
    stock: 'In Stock',
    description: 'Heavy-duty 10–20kW three-phase low-voltage hybrid inverter supporting 100% unbalanced phase output, 200% EPS peak overload, and seamless battery storage integration.',
    features: [
      'Power Range: 10kW / 15kW / 20kW Three-Phase LV Hybrid',
      'Supports 100% Three-Phase Unbalanced Output on Grid & Backup',
      '<4ms Seamless Switchover with 200% EPS Overload for 10s',
      '200% PV Oversizing & Max. 32A MPPT Input Current',
      'Parallel Operation up to 6 Units with Generator Control'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796625649/Screenshot_2026-12-07_124019_za9mar.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626387/solax-x3-neo-lv_10_kW_15_kW_3phase_hybrid_rlpi7u.pdf',
  },
  {
    name: 'solax-tb-ld51 5.12kWh Low Voltage LFP Battery',
    categoryName: 'Battery',
    stock: 'In Stock',
    description: 'Safe, modular 5.12kWh 51.2V LiFePO4 low-voltage energy storage battery with >6,000 cycle life, IP65 protection, and flexible wall or floor mounting.',
    features: [
      'Usable Energy Capacity: 5.12 kWh (51.2V LiFePO4 Chemistry)',
      'Over 6,000 Life Cycles at 90% Depth of Discharge (DOD)',
      'Scalable up to 16 Modules in Parallel (81.92 kWh Max)',
      'IP65 Waterproof Enclosure for Indoor or Outdoor Installation',
      'Built-in Smart BMS with Remote Firmware Upgrade'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796625721/Screenshot_2026-12-07_124129_el7uuz.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626389/solax-ld51-Battery_5_kWh_hkvh01.pdf',
  },
  {
    name: 'solax-tb-ld160 & ld140 16kWh Low Voltage LFP Battery',
    categoryName: 'Battery',
    stock: 'In Stock',
    description: 'High-capacity 16kWh / 14.3kWh floor-standing low-voltage LFP battery system built for whole-home and commercial backup with aerosol fire suppression and caster wheels.',
    features: [
      'Usable Energy Capacity: 16.0 kWh (LD160) / 14.3 kWh (LD143)',
      'Expandable up to 16 Units in Parallel (256 kWh Total)',
      'Integrated Aerosol Fire Suppression & Multi-Layer BMS Safety',
      'High Charge/Discharge Current (155A / 220A) for Heavy Loads',
      'IP40 Floor-Standing Cabinet with Built-in Wheels & LCD'
    ],
    imageUrls: ['https://res.cloudinary.com/kpuio2i4/image/upload/v1796625814/Screenshot_2026-12-07_124241_kcf747.png'],
    pdfUrl: 'https://res.cloudinary.com/kpuio2i4/image/upload/v1796626392/solax-ld143-160-_Battery_16_kWh_ea6ytw.pdf',
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // Ensure Inverter & Battery categories exist
    const categoryMap = {};
    for (const catName of ['Inverter', 'Battery']) {
      const slug = catName.toLowerCase();
      let cat = await Category.findOne({
        name: { $regex: new RegExp(`^${catName}$`, 'i') },
      });
      if (!cat) {
        cat = await Category.create({ name: catName, slug });
        console.log(`Created Category: ${catName}`);
      }
      categoryMap[catName] = cat._id;
    }

    // Insert products (skip if already exists by name)
    for (const item of solaxSeedData) {
      const exists = await Product.findOne({ name: item.name });
      if (exists) {
        console.log(`Skipped (Already exists): ${item.name}`);
        continue;
      }

      await Product.create({
        name: item.name,
        category: categoryMap[item.categoryName],
        stock: item.stock,
        description: item.description,
        features: item.features,
        imageUrls: item.imageUrls,
        pdfUrl: item.pdfUrl,
      });
      console.log(`Inserted: ${item.name}`);
    }

    console.log('\n🎉 All 8 SolaX products seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed Error:', err);
    process.exit(1);
  }
}

seedProducts();