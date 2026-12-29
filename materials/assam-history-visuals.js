(function () {
  const M = (window.STUDY_MATERIALS = window.STUDY_MATERIALS || {});

  function attach(id, diagrams, sources) {
    if (!M[id]) return;
    if (diagrams && diagrams.length) M[id].diagrams = diagrams;
    if (sources && sources.length) M[id].sources = sources;
  }

  // 1. Ancient Assam History
  attach(
    't-ah-a1',
    [
      {
        title: 'Map: Four Pithas of Ancient Kamarupa (Yogini Tantra)',
        caption: 'Schematic west-to-east division of Kamarupa by major rivers from Karatoya to Dikrai.',
        svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="190" rx="8" fill="#f8fafc"/>
          <path d="M 35 125 Q 200 108 380 118 T 725 105" fill="none" stroke="#3b82f6" stroke-width="5" opacity="0.35"/>
          <text x="380" y="148" text-anchor="middle" font-size="11" fill="#1d4ed8" font-weight="600">Brahmaputra (Lauhitya) Axis</text>
          <rect x="40" y="34" width="155" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="117" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Ratnapitha</text>
          <text x="117" y="76" text-anchor="middle" font-size="10.5" fill="#1e40af">Karatoya → Sonkosh</text>
          <rect x="210" y="34" width="155" height="62" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <text x="287" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#134e4a">2. Kampitha</text>
          <text x="287" y="76" text-anchor="middle" font-size="10.5" fill="#0f766e">Sonkosh → Kapili</text>
          <rect x="380" y="34" width="165" height="62" rx="8" fill="#fef3c7" stroke="#b45309"/>
          <text x="462" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">3. Swarnapitha</text>
          <text x="462" y="76" text-anchor="middle" font-size="10.5" fill="#92400e">Pushpika → Bhairabi</text>
          <rect x="560" y="34" width="160" height="62" rx="8" fill="#ede9fe" stroke="#6d28d9"/>
          <text x="640" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#4c1d95">4. Saumarpitha</text>
          <text x="640" y="76" text-anchor="middle" font-size="10.5" fill="#5b21b6">Bhairabi → Dikrai</text>
          <text x="380" y="175" text-anchor="middle" font-size="10.5" fill="#475569">Danava (Mahiranga) → Bhauma (Narakasura, Bhagadatta) → Historical Kamarupa</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XI · State & Etymology (p. 78)', src: 'materials/sources/sa11-078.jpg' },
      { label: 'Swadesh Adhyayan XI · Kamarupa Extent (p. 80)', src: 'materials/sources/sa11-080.jpg' },
      { label: 'SPM Assam History P-1 · Sources & Etymology', src: 'materials/sources/spm_p1-02.jpg' },
      { label: 'SPM Assam History P-1 · Danava & Narakasura', src: 'materials/sources/spm_p1-03.jpg' }
    ]
  );

  attach(
    't-ah-m1',
    [
      {
        title: 'Timeline: Three Historical Dynasties of Ancient Kamarupa (c. 350–1120 CE)',
        caption: 'Chronological progression of capitals and landmark rulers.',
        svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="175" rx="8" fill="#f8fafc"/>
          <line x1="55" y1="55" x2="705" y2="55" stroke="#94a3b8" stroke-width="3"/>
          <rect x="45" y="75" width="205" height="78" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <circle cx="147" cy="55" r="7" fill="#2563eb"/>
          <text x="147" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">c. 350 – 650 CE</text>
          <text x="147" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Varman Dynasty</text>
          <text x="147" y="116" text-anchor="middle" font-size="10.5" fill="#1e40af">Pushyavarman → Bhaskaravarman</text>
          <text x="147" y="133" text-anchor="middle" font-size="10" fill="#334155">Cap: Pragjyotishpura · Xuanzang (643)</text>
          <rect x="275" y="75" width="210" height="78" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <circle cx="380" cy="55" r="7" fill="#0f766e"/>
          <text x="380" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">c. 650 – 900 CE</text>
          <text x="380" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#134e4a">Mlechchha (Salastambha)</text>
          <text x="380" y="116" text-anchor="middle" font-size="10.5" fill="#0f766e">Salastambha, Harjjara, Vanamala</text>
          <text x="380" y="133" text-anchor="middle" font-size="10" fill="#334155">Cap: Harruppesvara (Tezpur)</text>
          <rect x="510" y="75" width="205" height="78" rx="8" fill="#ede9fe" stroke="#6d28d9"/>
          <circle cx="612" cy="55" r="7" fill="#6d28d9"/>
          <text x="612" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">c. 900 – 1120 CE</text>
          <text x="612" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#4c1d95">Pala Dynasty</text>
          <text x="612" y="116" text-anchor="middle" font-size="10.5" fill="#5b21b6">Brahmapala, Ratnapala, Dharmapala</text>
          <text x="612" y="133" text-anchor="middle" font-size="10" fill="#334155">Cap: Durjaya / Kamarupanagara</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XI · Ancient Kamarupa (p. 85)', src: 'materials/sources/sa11-085.jpg' },
      { label: 'Swadesh Adhyayan XI · Salastambha & Pala (p. 88)', src: 'materials/sources/sa11-088.jpg' },
      { label: 'SPM Assam History P-1 · Varman & Bhaskara', src: 'materials/sources/spm_p1-06.jpg' },
      { label: 'SPM Assam History P-1 · Salastambha & Pala', src: 'materials/sources/spm_p1-09.jpg' }
    ]
  );

  attach(
    't-ah-a2',
    [
      {
        title: 'Diagram: Administrative & Territorial Hierarchy of Ancient Kamarupa',
        caption: 'Gupta-patterned multi-tier governance from the Swargadeo-like divine monarch down to village hamlets.',
        svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="185" rx="8" fill="#f8fafc"/>
          <rect x="240" y="14" width="280" height="44" rx="8" fill="#1e40af"/>
          <text x="380" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Maharajadhiraja (King)</text>
          <text x="380" y="49" text-anchor="middle" font-size="10" fill="#dbeafe">Council (Sachivas/Amatyas) + 5 Maha-Officers</text>
          <line x1="380" y1="58" x2="380" y2="76" stroke="#64748b" stroke-width="2"/>
          <line x1="120" y1="76" x2="640" y2="76" stroke="#64748b" stroke-width="2"/>
          <rect x="40" y="90" width="160" height="72" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="120" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Bhukti → Mandala</text>
          <text x="120" y="130" text-anchor="middle" font-size="10" fill="#334155">Provinces &amp; subdivisions</text>
          <text x="120" y="146" text-anchor="middle" font-size="10" fill="#334155">Royal Sasanas</text>
          <rect x="220" y="90" width="160" height="72" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <text x="300" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#134e4a">Visaya (Visayapati)</text>
          <text x="300" y="130" text-anchor="middle" font-size="10" fill="#334155">Adhikarana (Office)</text>
          <text x="300" y="146" text-anchor="middle" font-size="10" fill="#334155">Nyayakaranika &amp; Kayastha</text>
          <rect x="400" y="90" width="160" height="72" rx="8" fill="#fef3c7" stroke="#b45309"/>
          <text x="480" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Grama / Pataka / Palli</text>
          <text x="480" y="130" text-anchor="middle" font-size="10" fill="#334155">Village headman &amp; elders</text>
          <text x="480" y="146" text-anchor="middle" font-size="10" fill="#334155">Brahmadeya &amp; Devottara</text>
          <rect x="580" y="90" width="150" height="72" rx="8" fill="#ede9fe" stroke="#6d28d9"/>
          <text x="655" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">Chaturanga Army</text>
          <text x="655" y="130" text-anchor="middle" font-size="10" fill="#334155">Elephants &amp; Strong Navy</text>
          <text x="655" y="146" text-anchor="middle" font-size="10" fill="#334155">30,000 boats (Bhaskara)</text>
        </svg>`
      }
    ],
    [
      { label: 'SPM Assam History P-2 · Central & Local Admin', src: 'materials/sources/spm_p2-1.jpg' },
      { label: 'SPM Assam History P-2 · Justice & Revenue', src: 'materials/sources/spm_p2-2.jpg' },
      { label: 'SPM Assam History P-2 · Military & Feudatories', src: 'materials/sources/spm_p2-3.jpg' },
      { label: 'SPM Assam History P-2 · Society & Culture', src: 'materials/sources/spm_p2-4.jpg' }
    ]
  );

  // 2. Medieval Assam History
  attach(
    't-ah-m2',
    null,
    [
      { label: 'Swadesh Adhyayan XI · Kamata & Bhuyans (p. 81)', src: 'materials/sources/sa11-081.jpg' },
      { label: 'Swadesh Adhyayan XI · Bakhtiyar & Kamata (p. 88)', src: 'materials/sources/sa11-088.jpg' },
      { label: 'SPM Assam History P-3 · Turkish Invasions', src: 'materials/sources/spm_p3-05.jpg' }
    ]
  );

  attach(
    't-ah-m3',
    [
      {
        title: 'Schematic Map: Four Major Medieval Kingdoms of Assam (13th–16th c.)',
        caption: 'Spatial distribution across the Brahmaputra and Barak–Dhansiri valleys prior to Ahom unification.',
        svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="185" rx="8" fill="#f8fafc"/>
          <path d="M 40 95 Q 250 75 480 88 T 720 75" fill="none" stroke="#3b82f6" stroke-width="6" opacity="0.3"/>
          <rect x="35" y="25" width="165" height="62" rx="8" fill="#fef3c7" stroke="#b45309"/>
          <text x="117" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Koch Kingdom (West)</text>
          <text x="117" y="65" text-anchor="middle" font-size="10" fill="#92400e">Biswa Singha, Naranarayan</text>
          <text x="117" y="79" text-anchor="middle" font-size="9.5" fill="#475569">Split 1581: Koch Bihar / Hajo</text>
          <rect x="225" y="105" width="175" height="62" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <text x="312" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#134e4a">Kachari (South-Central)</text>
          <text x="312" y="145" text-anchor="middle" font-size="10" fill="#0f766e">Dimapur → Maibang → Cachar</text>
          <text x="312" y="159" text-anchor="middle" font-size="9.5" fill="#475569">Satrudaman, Detchung</text>
          <rect x="385" y="22" width="165" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="467" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Ahom Kingdom (Upper)</text>
          <text x="467" y="62" text-anchor="middle" font-size="10" fill="#1e40af">Charaideo · Sukapha (1228)</text>
          <text x="467" y="76" text-anchor="middle" font-size="9.5" fill="#475569">Unified Valley by 17th c.</text>
          <rect x="570" y="25" width="155" height="62" rx="8" fill="#ede9fe" stroke="#6d28d9"/>
          <text x="647" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#4c1d95">Chutia (North-East)</text>
          <text x="647" y="65" text-anchor="middle" font-size="10" fill="#5b21b6">Sadiya · Birpal, Sadhani</text>
          <text x="647" y="79" text-anchor="middle" font-size="9.5" fill="#475569">Annexed 1523 by Suhungmung</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XI · Chutia & Kachari (p. 82)', src: 'materials/sources/sa11-082.jpg' },
      { label: 'Swadesh Adhyayan XI · Koch & Ahom (p. 83)', src: 'materials/sources/sa11-083.jpg' },
      { label: 'SPM Assam History P-3 · Chutia & Sati Sadhani', src: 'materials/sources/spm_p3-08.jpg' },
      { label: 'SPM Assam History P-3 · Koch & Naranarayan', src: 'materials/sources/spm_p3-10.jpg' }
    ]
  );

  attach(
    't-ah-m4',
    [
      {
        title: 'Route Map: Chaolung Sukapha’s Journey (1215–1253 CE)',
        caption: 'From Mong Mao across the Patkai Hills to permanent settlement at Charaideo.',
        svg: `<svg viewBox="0 0 760 140" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="140" rx="8" fill="#f8fafc"/>
          <line x1="65" y1="65" x2="695" y2="65" stroke="#0f766e" stroke-width="3" stroke-dasharray="6,4"/>
          <circle cx="80" cy="65" r="8" fill="#0f766e"/><text x="80" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Mong Mao</text><text x="80" y="92" text-anchor="middle" font-size="10" fill="#475569">1215 CE</text>
          <circle cx="230" cy="65" r="8" fill="#0f766e"/><text x="230" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Patkai / Khamjang</text><text x="230" y="92" text-anchor="middle" font-size="10" fill="#475569">Naga Diplomacy</text>
          <circle cx="385" cy="65" r="8" fill="#2563eb"/><text x="385" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Namrup (2 Dec)</text><text x="385" y="92" text-anchor="middle" font-size="10" fill="#1d4ed8">1228 CE (Asom Divas)</text>
          <circle cx="535" cy="65" r="8" fill="#0f766e"/><text x="535" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Tipam &amp; Habung</text><text x="535" y="92" text-anchor="middle" font-size="10" fill="#475569">Moran-Barahi Ties</text>
          <circle cx="675" cy="65" r="9" fill="#b45309"/><text x="675" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Charaideo</text><text x="675" y="92" text-anchor="middle" font-size="10" fill="#92400e">1253 CE (Capital)</text>
          <text x="380" y="124" text-anchor="middle" font-size="10.5" fill="#475569">Patra Mantris: Burhagohain &amp; Bargohain · Mung-dun-sun-kham · Buranji Tradition</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XI · Formation of Ahom Kingdom (p. 91)', src: 'materials/sources/sa11-091.jpg' },
      { label: 'Swadesh Adhyayan XI · Sukapha & Charaideo (p. 92)', src: 'materials/sources/sa11-092.jpg' },
      { label: 'SPM Assam History P-4 · Chaolung Sukapha', src: 'materials/sources/spm_p4-1.jpg' }
    ]
  );

  attach(
    't-ah-m5',
    [
      {
        title: 'Diagram: Ahom State Machinery & Paik–Khel Hierarchy',
        caption: 'Cooperative monarchy (Swargadeo + 3 Dangariyas) and decimal-like Paik command ladder.',
        svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="190" rx="8" fill="#f8fafc"/>
          <rect x="255" y="12" width="250" height="38" rx="8" fill="#1e3a8a"/>
          <text x="380" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Swargadeo (Ahom King)</text>
          <rect x="45" y="66" width="205" height="46" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="147" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">3 Dangariyas (Gohains)</text>
          <text x="147" y="102" text-anchor="middle" font-size="9.5" fill="#1e40af">Burha · Bar · Barpatra (1504)</text>
          <rect x="275" y="66" width="210" height="46" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <text x="380" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Barbarua &amp; Barphukan</text>
          <text x="380" y="102" text-anchor="middle" font-size="9.5" fill="#0f766e">Upper Exec/Jud · Lower Viceroy</text>
          <rect x="510" y="66" width="205" height="46" rx="8" fill="#fef3c7" stroke="#b45309"/>
          <text x="612" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Frontier Wardens &amp; Posa</text>
          <text x="612" y="102" text-anchor="middle" font-size="9.5" fill="#92400e">Sadiya · Marangi · Salal Gohains</text>
          <rect x="45" y="128" width="670" height="48" rx="8" fill="#ede9fe" stroke="#6d28d9"/>
          <text x="380" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Paik Ladder (4/3 Paiks = 1 Got · 2 Puras Ga-mati)</text>
          <text x="380" y="164" text-anchor="middle" font-size="10.5" fill="#5b21b6">Bora (20) → Saikia (100) → Hazarika (1,000) → Rajkhowa (&lt;3,000) → Phukan (6,000)</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XI · Ahom State & Posa (p. 96)', src: 'materials/sources/sa11-096.jpg' },
      { label: 'Swadesh Adhyayan XI · Self-Dependent Society (p. 97)', src: 'materials/sources/sa11-097.jpg' },
      { label: 'SPM Assam History P-4 · Paik System', src: 'materials/sources/spm_p4-5.jpg' },
      { label: 'SPM Assam History P-6 · Ahom Administration', src: 'materials/sources/spm_p6-08.jpg' }
    ]
  );

  attach(
    't-ah-m6',
    null,
    [
      { label: 'Swadesh Adhyayan XI · Suhungmung Expansion (p. 93)', src: 'materials/sources/sa11-093.jpg' },
      { label: 'SPM Assam History P-4 · Suhungmung & Mula Gabharu', src: 'materials/sources/spm_p4-3.jpg' },
      { label: 'SPM Assam History P-4 · Suklenmung to Pratap Singha', src: 'materials/sources/spm_p4-4.jpg' }
    ]
  );

  attach(
    't-ah-m7',
    [
      {
        title: 'Battle Sequence: Recapture of Guwahati to Saraighat (1667–1671 CE)',
        caption: 'Naval fortifications and Lachit Barphukan’s decisive counter-attack on the Brahmaputra.',
        svg: `<svg viewBox="0 0 760 135" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="135" rx="8" fill="#f8fafc"/>
          <rect x="30" y="30" width="155" height="65" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="107" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Aug 1667</text>
          <text x="107" y="72" text-anchor="middle" font-size="10" fill="#1e40af">Lachit recaptures Guwahati</text>
          <text x="107" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Under Chakradhvaj Singha</text>
          <rect x="210" y="30" width="160" height="65" rx="8" fill="#fee2e2" stroke="#dc2626"/>
          <text x="290" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">1669 · Alaboi</text>
          <text x="290" y="72" text-anchor="middle" font-size="10" fill="#991b1b">10,000 Ahom soldiers lost</text>
          <text x="290" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Pitched land battle</text>
          <rect x="395" y="30" width="165" height="65" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <text x="477" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#134e4a">April 1671 · Saraighat</text>
          <text x="477" y="72" text-anchor="middle" font-size="10" fill="#0f766e">Lachit leads naval charge</text>
          <text x="477" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Ram Singh defeated</text>
          <rect x="585" y="30" width="145" height="65" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="657" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Frontier Fixed</text>
          <text x="657" y="72" text-anchor="middle" font-size="10" fill="#166534">Manas (N) &amp; Goalpara (S)</text>
          <text x="657" y="86" text-anchor="middle" font-size="9.5" fill="#475569">Guwahati Barphukan HQ</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XI · Saraighat Victory (p. 94)', src: 'materials/sources/sa11-094.jpg' },
      { label: 'SPM Assam History P-5 · Saraighat & Ram Singh', src: 'materials/sources/spm_p5-02.jpg' },
      { label: 'SPM Assam History P-5 · Lachit Leadership & Strategy', src: 'materials/sources/spm_p5-03.jpg' }
    ]
  );

  attach(
    't-ah-m8',
    null,
    [
      { label: 'Swadesh Adhyayan XI · Mir Jumla & Gadadhar Singha (p. 95)', src: 'materials/sources/sa11-095.jpg' },
      { label: 'SPM Assam History P-4 · Ghilajharighat Treaty', src: 'materials/sources/spm_p4-9.jpg' },
      { label: 'SPM Assam History P-5 · Laluk Sola & Gadadhar', src: 'materials/sources/spm_p5-05.jpg' }
    ]
  );

  attach(
    't-ah-m9',
    [
      {
        title: 'Timeline: Ahom–Mughal Frontier Shifts (1616–1682 CE)',
        caption: 'Oscillation of the western Ahom frontier between Barnadi, Bharali, and Manas.',
        svg: `<svg viewBox="0 0 760 130" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="130" rx="8" fill="#f8fafc"/>
          <line x1="45" y1="62" x2="715" y2="62" stroke="#64748b" stroke-width="3"/>
          <circle cx="85" cy="62" r="7" fill="#16a34a"/><text x="85" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">1616 · Samdhara</text><text x="85" y="88" text-anchor="middle" font-size="10" fill="#334155">Ahom Victory</text>
          <circle cx="230" cy="62" r="7" fill="#2563eb"/><text x="230" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1639 · Asurar Ali</text><text x="230" y="88" text-anchor="middle" font-size="10" fill="#334155">Border: Barnadi</text>
          <circle cx="385" cy="62" r="7" fill="#dc2626"/><text x="385" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">1663 · Ghilajharighat</text><text x="385" y="88" text-anchor="middle" font-size="10" fill="#334155">Border: Bharali</text>
          <circle cx="535" cy="62" r="7" fill="#16a34a"/><text x="535" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">1671 · Saraighat</text><text x="535" y="88" text-anchor="middle" font-size="10" fill="#334155">Border: Manas</text>
          <circle cx="675" cy="62" r="7" fill="#0f766e"/><text x="675" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">1682 · Itakhuli</text><text x="675" y="88" text-anchor="middle" font-size="10" fill="#334155">Final Manas Border</text>
        </svg>`
      }
    ],
    [
      { label: 'SPM Assam History P-4 · Samdhara & Pratap Singha', src: 'materials/sources/spm_p4-7.jpg' },
      { label: 'SPM Assam History P-4 · Mir Jumla Expedition', src: 'materials/sources/spm_p4-8.jpg' },
      { label: 'SPM Assam History P-5 · Reasons for 1662 Defeat', src: 'materials/sources/spm_p5-01.jpg' }
    ]
  );

  attach(
    't-ah-m10',
    null,
    [
      { label: 'SPM Assam History P-5 · Moamoria Origins & 1st Revolt', src: 'materials/sources/spm_p5-12.jpg' },
      { label: 'SPM Assam History P-6 · 3rd Revolt & Matak Rajya', src: 'materials/sources/spm_p6-01.jpg' },
      { label: 'SPM Assam History P-6 · Moamoria Overview & Impact', src: 'materials/sources/spm_p6-02.jpg' }
    ]
  );

  attach(
    't-ah-m11',
    [
      {
        title: 'Cascade: Moamoria Crisis → Burmese Invasions → Treaty of Yandabo (1826)',
        caption: 'How internal Ahom collapse led to "Maanor Din" and British annexation.',
        svg: `<svg viewBox="0 0 760 125" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="125" rx="8" fill="#f8fafc"/>
          <rect x="25" y="25" width="160" height="70" rx="8" fill="#fef3c7" stroke="#b45309"/>
          <text x="105" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">1817 · 1st Invasion</text>
          <text x="105" y="66" text-anchor="middle" font-size="9.5" fill="#92400e">Badan Chandra invited</text>
          <text x="105" y="80" text-anchor="middle" font-size="9.5" fill="#475569">Burmese; Ghiladhari</text>
          <rect x="205" y="25" width="160" height="70" rx="8" fill="#fee2e2" stroke="#dc2626"/>
          <text x="285" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">1819 &amp; 1821–24</text>
          <text x="285" y="66" text-anchor="middle" font-size="9.5" fill="#991b1b">Alamingi &amp; Bandula</text>
          <text x="285" y="80" text-anchor="middle" font-size="9.5" fill="#475569">Maanor Din Terror</text>
          <rect x="385" y="25" width="170" height="70" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="470" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1824–26 · Anglo-Burmese</text>
          <text x="470" y="66" text-anchor="middle" font-size="9.5" fill="#1e40af">Lord Amherst declared war</text>
          <text x="470" y="80" text-anchor="middle" font-size="9.5" fill="#475569">Badarpur &amp; Jaintia Treaties</text>
          <rect x="575" y="25" width="160" height="70" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="655" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">24 Feb 1826 · Yandabo</text>
          <text x="655" y="66" text-anchor="middle" font-size="9.5" fill="#166534">Ava renounced Assam</text>
          <text x="655" y="80" text-anchor="middle" font-size="9.5" fill="#475569">British Rule Begins</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XII · Burmese Invasions (p. 88)', src: 'materials/sources/sa12-088.jpg' },
      { label: 'Swadesh Adhyayan XII · Treaty of Yandabo (p. 89)', src: 'materials/sources/sa12-089.jpg' },
      { label: 'SPM Assam History P-6 · Burmese Invasions & Yandabo', src: 'materials/sources/spm_p6-04.jpg' }
    ]
  );

  // 3. Modern Assam History
  attach(
    't-ah-mod1',
    null,
    [
      { label: 'Swadesh Adhyayan XII · Map 6.1 Colonial Assam (p. 92)', src: 'materials/sources/sa12-092.jpg' },
      { label: 'SPM Assam History P-7 · David Scott Reforms', src: 'materials/sources/spm_p7-02.jpg' },
      { label: 'SPM Assam History P-7 · Treaty of Guwahati (1833)', src: 'materials/sources/spm_p7-06.jpg' },
      { label: 'SPM Assam History P-7 · Annexation of Upper Assam', src: 'materials/sources/spm_p7-09.jpg' }
    ]
  );

  attach(
    't-ah-mod2',
    null,
    [
      { label: 'Swadesh Adhyayan XII · Tea Industry Origins (p. 155)', src: 'materials/sources/sa12-155.jpg' },
      { label: 'Swadesh Adhyayan XII · Bruce & Assam Tea Co. (p. 156)', src: 'materials/sources/sa12-156.jpg' },
      { label: 'SPM Assam History P-7 · Immigration & Line System', src: 'materials/sources/spm_p7-25.jpg' }
    ]
  );

  attach(
    't-ah-mod3',
    [
      {
        title: 'Timeline: Anti-British & Agrarian Resistance in 19th-Century Assam',
        caption: 'From aristocratic restoration attempts (1828–30) to grassroots Raij Mel uprisings (1861–94).',
        svg: `<svg viewBox="0 0 760 130" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="130" rx="8" fill="#f8fafc"/>
          <line x1="45" y1="62" x2="715" y2="62" stroke="#b45309" stroke-width="3"/>
          <circle cx="85" cy="62" r="7" fill="#b45309"/><text x="85" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">1828–30</text><text x="85" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Gomdhar &amp; Piyali</text>
          <circle cx="225" cy="62" r="7" fill="#b45309"/><text x="225" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">1829–33</text><text x="225" y="88" text-anchor="middle" font-size="9.5" fill="#334155">U Tirot Sing (Khasi)</text>
          <circle cx="375" cy="62" r="7" fill="#dc2626"/><text x="375" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Oct 1861</text><text x="375" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Phulaguri Dhawa</text>
          <circle cx="525" cy="62" r="7" fill="#dc2626"/><text x="525" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Dec 1893–Jan 94</text><text x="525" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Rangia &amp; Lachima</text>
          <circle cx="670" cy="62" r="8" fill="#991b1b"/><text x="670" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">28 Jan 1894</text><text x="670" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Patharughat (Doli Ran)</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XII · Anti-British Uprisings (p. 94)', src: 'materials/sources/sa12-094.jpg' },
      { label: 'Swadesh Adhyayan XII · Phulaguri (p. 99)', src: 'materials/sources/sa12-099.jpg' },
      { label: 'Swadesh Adhyayan XII · Patharughat & Rangia (p. 100)', src: 'materials/sources/sa12-100.jpg' },
      { label: 'SPM Assam History P-7 · Phulaguri & Assam Riots', src: 'materials/sources/spm_p7-13.jpg' }
    ]
  );

  attach(
    't-ah-mod4',
    null,
    [
      { label: 'Swadesh Adhyayan XII · Political Awakening (p. 104)', src: 'materials/sources/sa12-104.jpg' },
      { label: 'SPM Assam History P-7 · Language Issue & Orunodoi', src: 'materials/sources/spm_p7-14.jpg' },
      { label: 'SPM Assam History P-7 · Assam Association (1903)', src: 'materials/sources/spm_p7-16.jpg' }
    ]
  );

  attach(
    't-ah-mod5',
    null,
    [
      { label: 'Swadesh Adhyayan XII · Non-Cooperation in Assam (p. 107)', src: 'materials/sources/sa12-107.jpg' },
      { label: 'Swadesh Adhyayan XII · Tea Workers & Women (p. 108)', src: 'materials/sources/sa12-108.jpg' },
      { label: 'SPM Assam History P-7 · APCC & Chargola Exodus', src: 'materials/sources/spm_p7-19.jpg' },
      { label: 'SPM Assam History P-7 · Gandhi’s Visit & Women', src: 'materials/sources/spm_p7-20.jpg' }
    ]
  );

  attach(
    't-ah-mod6',
    null,
    [
      { label: 'Swadesh Adhyayan XII · 1857 & Maniram Dewan (p. 98)', src: 'materials/sources/sa12-095.jpg' },
      { label: 'SPM Assam History P-7 · Maniram Dewan (1857)', src: 'materials/sources/spm_p7-10.jpg' },
      { label: 'SPM Assam History P-7 · Quit India Martyrs', src: 'materials/sources/spm_p7-24.jpg' }
    ]
  );

  attach(
    't-ah-mod7',
    null,
    [
      { label: 'Swadesh Adhyayan XII · Quit India in Assam (p. 114)', src: 'materials/sources/sa12-114.jpg' },
      { label: 'Swadesh Adhyayan XII · Martyrs & Mrityu Bahini (p. 115)', src: 'materials/sources/sa12-115.jpg' },
      { label: 'SPM Assam History P-7 · Quit India Repression', src: 'materials/sources/spm_p7-23.jpg' },
      { label: 'SPM Assam History P-7 · Gohpur & Sarupathar Martyrs', src: 'materials/sources/spm_p7-24.jpg' }
    ]
  );

  attach(
    't-ah-mod8',
    [
      {
        title: 'Timeline: Assam in the Final Phase of Independence (1930–1947)',
        caption: 'From the Cunningham Circular and Civil Disobedience to defeating Group C and the Sylhet Referendum.',
        svg: `<svg viewBox="0 0 760 130" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="130" rx="8" fill="#f8fafc"/>
          <line x1="45" y1="62" x2="715" y2="62" stroke="#2563eb" stroke-width="3"/>
          <circle cx="95" cy="62" r="7" fill="#2563eb"/><text x="95" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">May 1930</text><text x="95" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Cunningham Circular</text>
          <circle cx="265" cy="62" r="7" fill="#2563eb"/><text x="265" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1938–39</text><text x="265" y="88" text-anchor="middle" font-size="9.5" fill="#334155">1st Bardoloi Ministry</text>
          <circle cx="455" cy="62" r="7" fill="#6d28d9"/><text x="455" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">1946 · Group C</text><text x="455" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Anti-Grouping Win</text>
          <circle cx="655" cy="62" r="8" fill="#16a34a"/><text x="655" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">July–Aug 1947</text><text x="655" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Sylhet Vote &amp; Freedom</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XII · Cunningham Circular (p. 110)', src: 'materials/sources/sa12-110.jpg' },
      { label: 'Swadesh Adhyayan XII · Cabinet Mission (p. 116)', src: 'materials/sources/sa12-116.jpg' },
      { label: 'Swadesh Adhyayan XII · Sylhet Referendum (p. 117)', src: 'materials/sources/sa12-117.jpg' },
      { label: 'SPM Assam History P-7 · Grouping & Mountbatten Plan', src: 'materials/sources/spm_p7-26.jpg' }
    ]
  );

  attach(
    't-ah-mod9',
    [
      {
        title: 'Diagram: Post-1947 Reorganization of Assam & Key Movements (1947–1985)',
        caption: 'Carve-out of hill states alongside Language Movements (1960, 1972) and the 1985 Assam Accord.',
        svg: `<svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
          <rect width="760" height="155" rx="8" fill="#f8fafc"/>
          <rect x="25" y="18" width="710" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
          <text x="380" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">States Carved Out of Undivided Assam</text>
          <text x="380" y="53" text-anchor="middle" font-size="10.5" fill="#1e40af">Nagaland (1963) · Meghalaya (1970/72) · Mizoram (1972/87) · Arunachal (1972/87) | Retained: Karbi Anglong &amp; NC Hills</text>
          <rect x="25" y="78" width="225" height="60" rx="8" fill="#fef3c7" stroke="#b45309"/>
          <text x="137" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">1960 &amp; 1972</text>
          <text x="137" y="118" text-anchor="middle" font-size="10" fill="#92400e">Official Language &amp; Medium</text>
          <rect x="267" y="78" width="225" height="60" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
          <text x="379" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">1979–1985</text>
          <text x="379" y="118" text-anchor="middle" font-size="10" fill="#0f766e">Assam Movement (AASU / AAGSP)</text>
          <rect x="510" y="78" width="225" height="60" rx="8" fill="#dcfce7" stroke="#16a34a"/>
          <text x="622" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">15 August 1985</text>
          <text x="622" y="118" text-anchor="middle" font-size="10" fill="#166534">Assam Accord (Cut-off: Mar 1971)</text>
        </svg>`
      }
    ],
    [
      { label: 'Swadesh Adhyayan XII · Reorganization & Language (p. 120)', src: 'materials/sources/sa12-120.jpg' },
      { label: 'Swadesh Adhyayan XII · 1962 War & Plain Tribes (p. 121)', src: 'materials/sources/sa12-121.jpg' },
      { label: 'Swadesh Adhyayan XII · Assam Agitation & Accord (p. 122)', src: 'materials/sources/sa12-122.jpg' }
    ]
  );
})();
