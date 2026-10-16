import React, { useState, useEffect } from 'react';

const MODELS = {
  Vector: {
    sector: 'Intralogistics',
    tagline: 'Point-to-point autonomous hauling',
    desc: 'Optimised for facility-floor transport across manufacturing, warehousing, and distribution environments.',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/486c08112ad15c04a5290af668af601cec501b85.jpg',
    imageClass: 'object-cover',
  },
  Teranaut: {
    sector: 'Area Coverage',
    tagline: 'Systematic precision floor coverage',
    desc: 'Built for environments that require rigorous, scheduled area coverage with millimeter-accurate edge tracking.',
    image: 'https://pplx-res.cloudinary.com/image/upload/pplx_search_images/3b5fafc8163db93eb97ba27a92dc2698e05f7e61.jpg',
    imageClass: 'object-cover grayscale',
  },
  Chetak: {
    sector: 'Hospitality',
    tagline: 'Intelligent service delivery',
    desc: 'Designed for hotels, restaurants, offices, and hospitals — delivering amenities, documents, and supplies with quiet, precise autonomy.',
    image: null,
    isUpload: true,
    imageClass: 'object-contain',
  },
};

const OPTIONS = {
  mobility: [
    { id: 'indoor',   label: 'Indoor slick',       sub: 'Smooth-floor optimised, low-profile' },
    { id: 'omni',     label: 'Omni-mecanum',        sub: 'Zero-radius turning, max maneuverability' },
    { id: 'outdoor',  label: 'All-terrain tread',   sub: 'Threshold + uneven surface capable' },
  ],
  sensor: [
    { id: 'basic',    label: 'LiDAR only',          sub: '360° obstacle detection & mapping' },
    { id: 'advanced', label: 'LiDAR + Vision',       sub: 'Adds camera array for semantic detection' },
  ],
  payload: [
    { id: 'standard', label: 'Standard trays',      sub: '400 × 500 mm · ~10 kg per tray' },
    { id: 'extended', label: 'Extended capacity',   sub: 'Reinforced stack · up to 50 kg total' },
    { id: 'custom',   label: 'Custom interface',    sub: 'Application-specific mounting plate' },
  ],
  fleet: [
    { id: 'single',   label: 'Standalone unit',     sub: 'Manual dispatch + basic telemetry' },
    { id: 'fleet',    label: 'Fleet OS integration', sub: 'Full real-time orchestration + OTA' },
  ],
  finish: [
    { id: 'matte-black',   label: 'Matte black',    color: '#18181b' },
    { id: 'stark-white',   label: 'Stark white',    color: '#f4f4f5' },
    { id: 'cyber-silver',  label: 'Cyber silver',   color: '#94a3b8' },
  ],
};

const ENQUIRY_FIELDS = [
  { key: 'name',     label: 'Full name',     type: 'text',  placeholder: 'Jane Smith' },
  { key: 'company',  label: 'Company',       type: 'text',  placeholder: 'Acme Logistics Ltd.' },
  { key: 'email',    label: 'Work email',    type: 'email', placeholder: 'jane@acme.com' },
  { key: 'units',    label: 'Units required', type: 'number', placeholder: '1' },
  { key: 'message',  label: 'Additional requirements', type: 'textarea', placeholder: 'Floor plan dimensions, integration needs, timeline...' },
];

const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';

export default function ConfiguratorModal({ isOpen, onClose, initialModel }) {
  const [config, setConfig] = useState({
    model:    'Vector',
    mobility: 'indoor',
    sensor:   'basic',
    payload:  'standard',
    fleet:    'single',
    finish:   'matte-black',
  });
  const [panel, setPanel] = useState('config');
  const [form, setForm] = useState({ name: '', company: '', email: '', units: '', message: '' });
  const [refId, setRefId] = useState('');
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialModel && MODELS[initialModel]) {
        setConfig(prev => ({ ...prev, model: initialModel }));
      }
      setPanel('config');
      setForm({ name: '', company: '', email: '', units: '', message: '' });
      setImgLoaded(false);
    }
  }, [isOpen, initialModel]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const select = (group, value) => setConfig(prev => ({ ...prev, [group]: value }));

  const submitEnquiry = (e) => {
    e.preventDefault();
    const rand = Math.floor(Math.random() * 90000 + 10000);
    setRefId(`CHK-ENQ-${rand}`);
    setPanel('success');
  };

  const activeModel = MODELS[config.model];

  const summaryLines = [
    ['Platform',  config.model],
    ['Sector',    activeModel.sector],
    ['Mobility',  OPTIONS.mobility.find(o => o.id === config.mobility)?.label],
    ['Sensor',    OPTIONS.sensor.find(o => o.id === config.sensor)?.label],
    ['Payload',   OPTIONS.payload.find(o => o.id === config.payload)?.label],
    ['Fleet OS',  OPTIONS.fleet.find(o => o.id === config.fleet)?.label],
    ['Finish',    OPTIONS.finish.find(o => o.id === config.finish)?.label],
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex"
      style={{ fontFamily: "'Satoshi', 'Inter', sans-serif" }}
    >
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,600,700,800&f[]=satoshi@300,400,500,700&display=swap');
        .font-cabinet { font-family: 'Cabinet Grotesk', sans-serif; }
        .cfg-scroll::-webkit-scrollbar { width: 0; }
        .cfg-scroll { scrollbar-width: none; }
        @keyframes cfg-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes cfg-slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cfg-fade-in  { animation: cfg-fade-in  0.35s ${ease} both; }
        .cfg-slide-up { animation: cfg-slide-up 0.45s ${ease} both; }
        @keyframes cfg-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        .cfg-pulse { animation: cfg-pulse 2s ease-in-out infinite; }
      `}</style>

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md cfg-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 flex w-full h-full cfg-slide-up">

        {/* ── LEFT: Visualizer ──────────────────────────────────────── */}
        <div className="hidden md:flex flex-col flex-1 bg-[#030508] relative overflow-hidden">

          {/* Blueprint grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(29,106,255,0.035) 1px, transparent 1px),
                linear-gradient(90deg, rgba(29,106,255,0.035) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
          />
          <div
            className="absolute pointer-events-none"
            style={{
              top: '-20%', left: '30%',
              width: '60vw', height: '60vw',
              background: 'radial-gradient(circle, rgba(29,106,255,0.08) 0%, transparent 65%)',
            }}
          />

          {/* Model switcher tabs */}
          <div className="relative z-10 flex items-center gap-1 p-6 pb-0">
            {Object.keys(MODELS).map(m => (
              <button
                key={m}
                onClick={() => select('model', m)}
                className={`px-4 py-2 text-[13px] font-medium transition-all duration-200 ${
                  config.model === m
                    ? 'bg-[#1e91bb]/15 text-[#1e91bb] border border-[#1e91bb]/35'
                    : 'text-[#6B7A94] hover:text-[#E8ECF2] border border-transparent hover:border-white/[0.07]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Robot image */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-12 py-8">
            <div className="relative w-full max-w-[380px] aspect-[3/4]">
              {activeModel.isUpload ? (
                <img
                  src="/src/assets/Chetak-1.jpg"
                  alt="Chetak hospitality AMR robot with modular tray shelves"
                  className={`w-full h-full object-contain transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImgLoaded(true)}
                  style={{ filter: 'drop-shadow(0 0 40px rgba(29,106,255,0.25))' }}
                />
              ) : (
                <img
                  src={activeModel.image}
                  alt={`Chetak ${config.model} AMR robot`}
                  className={`w-full h-full ${activeModel.imageClass} transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImgLoaded(true)}
                  style={{ filter: 'saturate(0.7) brightness(0.85) drop-shadow(0 0 32px rgba(29,106,255,0.2))' }}
                />
              )}
              {!imgLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border border-[#1e91bb]/40 border-t-[#1e91bb] rounded-full animate-spin" />
                </div>
              )}

              {/* Finish color indicator */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#080c12]/80 backdrop-blur-sm border border-white/[0.07] px-3 py-1.5">
                <div
                  className="w-3 h-3 rounded-full border border-white/20"
                  style={{ background: OPTIONS.finish.find(f => f.id === config.finish)?.color }}
                />
                <span className="text-[11px] text-[#6B7A94] tracking-wide">
                  {OPTIONS.finish.find(f => f.id === config.finish)?.label}
                </span>
              </div>
            </div>
          </div>

          {/* Model info bar */}
          <div className="relative z-10 border-t border-white/[0.07] p-6 bg-[#080c12]/50 backdrop-blur-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.1em] uppercase text-[#1e91bb] mb-1">{activeModel.sector}</div>
                <h2 className="font-cabinet text-3xl font-bold text-white leading-tight mb-2">
                  Chetak <span className="text-[#1e91bb]">{config.model}</span>
                </h2>
                <p className="text-[13px] text-[#6B7A94] leading-relaxed max-w-[40ch]">{activeModel.desc}</p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e] cfg-pulse" />
                <span className="text-[10px] text-[#6B7A94] tracking-wide">In production</span>
              </div>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-9 h-9 flex items-center justify-center border border-white/[0.07] bg-[#080c12]/60 backdrop-blur-sm text-[#6B7A94] hover:text-white hover:border-white/20 transition-all duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* ── RIGHT: Control panel ──────────────────────────────────── */}
        <div className="w-full md:w-[400px] bg-[#080c12] border-l border-white/[0.07] flex flex-col overflow-hidden">

          {/* Mobile close */}
          <div className="md:hidden flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
            <span className="font-cabinet text-base font-bold text-white">Configure Chetak</span>
            <button onClick={onClose} className="text-[#6B7A94] hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 5l10 10M15 5l-10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* ── PANEL: CONFIG ── */}
          {panel === 'config' && (
            <div className="flex flex-col flex-1 overflow-y-auto cfg-scroll cfg-slide-up">
              <div className="px-6 py-5 border-b border-white/[0.07] bg-[#030508]/40">
                <div className="text-[11px] tracking-[0.1em] uppercase text-[#1e91bb] mb-1">Step 1 of 2</div>
                <div className="text-sm font-medium text-[#E8ECF2]">Hardware configuration</div>
              </div>

              <div className="flex-1 px-6 py-6 space-y-8 overflow-y-auto cfg-scroll">

                {/* Model — mobile only */}
                <div className="md:hidden">
                  <SectionLabel>Platform</SectionLabel>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.keys(MODELS).map(m => (
                      <button
                        key={m}
                        onClick={() => select('model', m)}
                        className={`py-2.5 text-[13px] font-medium border transition-all duration-200 ${
                          config.model === m
                            ? 'bg-[#1e91bb]/10 text-[#1e91bb] border-[#1e91bb]/40'
                            : 'text-[#6B7A94] border-white/[0.07] hover:text-[#E8ECF2] hover:border-white/15'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Finish */}
                <div>
                  <SectionLabel>Chassis finish</SectionLabel>
                  <div className="flex gap-3">
                    {OPTIONS.finish.map(f => (
                      <button
                        key={f.id}
                        onClick={() => select('finish', f.id)}
                        title={f.label}
                        className={`flex-1 py-3 flex flex-col items-center gap-2 border transition-all duration-200 ${
                          config.finish === f.id
                            ? 'border-[#1e91bb]/50 bg-[#1e91bb]/08'
                            : 'border-white/[0.07] hover:border-white/15'
                        }`}
                      >
                        <div
                          className="w-5 h-5 rounded-full border border-white/20 shadow"
                          style={{ background: f.color }}
                        />
                        <span className="text-[10px] text-[#6B7A94] tracking-wide leading-tight text-center">{f.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobility */}
                <div>
                  <SectionLabel>Mobility layout</SectionLabel>
                  <div className="space-y-2">
                    {OPTIONS.mobility.map(o => (
                      <OptionCard
                        key={o.id}
                        label={o.label}
                        sub={o.sub}
                        active={config.mobility === o.id}
                        onClick={() => select('mobility', o.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Sensor */}
                <div>
                  <SectionLabel>Sensor array</SectionLabel>
                  <div className="space-y-2">
                    {OPTIONS.sensor.map(o => (
                      <OptionCard
                        key={o.id}
                        label={o.label}
                        sub={o.sub}
                        active={config.sensor === o.id}
                        onClick={() => select('sensor', o.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Payload */}
                <div>
                  <SectionLabel>Payload configuration</SectionLabel>
                  <div className="space-y-2">
                    {OPTIONS.payload.map(o => (
                      <OptionCard
                        key={o.id}
                        label={o.label}
                        sub={o.sub}
                        active={config.payload === o.id}
                        onClick={() => select('payload', o.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Fleet OS */}
                <div>
                  <SectionLabel>Fleet management</SectionLabel>
                  <div className="space-y-2">
                    {OPTIONS.fleet.map(o => (
                      <OptionCard
                        key={o.id}
                        label={o.label}
                        sub={o.sub}
                        active={config.fleet === o.id}
                        onClick={() => select('fleet', o.id)}
                      />
                    ))}
                  </div>
                </div>

              </div>

              {/* Summary strip */}
              <div className="px-6 py-4 border-t border-white/[0.07] bg-[#030508]/40 space-y-1.5">
                {summaryLines.slice(2).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-[12px]">
                    <span className="text-[#6B7A94]">{k}</span>
                    <span className="text-[#E8ECF2] font-medium">{v}</span>
                  </div>
                ))}
              </div>

              <div className="px-6 py-5 border-t border-white/[0.07]">
                <button
                  onClick={() => setPanel('enquiry')}
                  className="w-full bg-[#1e91bb] text-white text-[15px] font-medium py-3.5 border border-[#1e91bb] transition-all duration-200 hover:bg-[#3d7fff] hover:shadow-[0_8px_28px_rgba(29,106,255,0.4)] hover:-translate-y-px active:translate-y-0 flex items-center justify-center gap-2"
                >
                  Proceed to enquiry
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* ── PANEL: ENQUIRY ── */}
          {panel === 'enquiry' && (
            <div className="flex flex-col flex-1 overflow-y-auto cfg-scroll cfg-slide-up">
              <div className="px-6 py-5 border-b border-white/[0.07] bg-[#030508]/40 flex items-center gap-3">
                <button
                  onClick={() => setPanel('config')}
                  className="text-[#6B7A94] hover:text-[#E8ECF2] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div>
                  <div className="text-[11px] tracking-[0.1em] uppercase text-[#1e91bb] mb-0.5">Step 2 of 2</div>
                  <div className="text-sm font-medium text-[#E8ECF2]">Place enquiry</div>
                </div>
              </div>

              {/* Config summary */}
              <div className="mx-6 mt-5 border border-white/[0.07] bg-[#030508]/50 p-4 space-y-2">
                <div className="text-[10px] tracking-[0.1em] uppercase text-[#6B7A94] mb-3">Your configuration</div>
                {summaryLines.map(([k, v]) => (
                  <div key={k} className="flex justify-between text-[12px]">
                    <span className="text-[#6B7A94]">{k}</span>
                    <span className="text-[#E8ECF2] font-medium">{v}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={submitEnquiry} className="flex flex-col flex-1 px-6 py-5 gap-4">
                {ENQUIRY_FIELDS.map(({ key, label, type, placeholder }) => (
                  <div key={key}>
                    <label className="block text-[12px] font-medium text-[#6B7A94] mb-1.5 tracking-wide">{label}</label>
                    {type === 'textarea' ? (
                      <textarea
                        rows={3}
                        required={false}
                        value={form[key]}
                        placeholder={placeholder}
                        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                        className="w-full bg-[#030508] border border-white/[0.07] px-3.5 py-2.5 text-sm text-[#E8ECF2] placeholder-[#2e3a4e] outline-none focus:border-[#1e91bb]/50 focus:ring-1 focus:ring-[#1e91bb]/30 transition-all duration-200 resize-none"
                      />
                    ) : (
                      <input
                        type={type}
                        required={key !== 'units' && key !== 'message'}
                        value={form[key]}
                        placeholder={placeholder}
                        min={key === 'units' ? 1 : undefined}
                        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                        className="w-full bg-[#030508] border border-white/[0.07] px-3.5 py-2.5 text-sm text-[#E8ECF2] placeholder-[#2e3a4e] outline-none focus:border-[#1e91bb]/50 focus:ring-1 focus:ring-[#1e91bb]/30 transition-all duration-200"
                      />
                    )}
                  </div>
                ))}

                <div className="mt-auto pt-4 border-t border-white/[0.07]">
                  <p className="text-[11px] text-[#6B7A94] leading-relaxed mb-4">
                    Our deployment team will review your specification and respond within 2 business days with a tailored proposal.
                  </p>
                  <button
                    type="submit"
                    className="w-full bg-[#1e91bb] text-white text-[15px] font-medium py-3.5 border border-[#1e91bb] transition-all duration-200 hover:bg-[#3d7fff] hover:shadow-[0_8px_28px_rgba(29,106,255,0.4)] hover:-translate-y-px active:translate-y-0"
                  >
                    Submit enquiry
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ── PANEL: SUCCESS ── */}
          {panel === 'success' && (
            <div className="flex flex-col flex-1 items-center justify-center px-8 py-12 cfg-slide-up text-center">
              <div className="w-16 h-16 border border-[#1e91bb]/30 bg-[#1e91bb]/08 flex items-center justify-center mb-8 relative">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14l6 6L23 8" stroke="#1e91bb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-[#1e91bb]" />
                <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-[#1e91bb]" />
              </div>

              <div className="text-[11px] tracking-[0.12em] uppercase text-[#1e91bb] mb-3">Enquiry received</div>
              <h3 className="font-cabinet text-2xl font-bold text-white mb-3 leading-tight">
                We'll be in touch shortly
              </h3>
              <p className="text-[13px] text-[#6B7A94] leading-relaxed mb-10 max-w-[30ch]">
                Our deployment team will review your Chetak {config.model} specification and respond within 2 business days.
              </p>

              <div className="w-full border border-white/[0.07] bg-[#030508]/60 p-5 mb-8">
                <div className="text-[10px] tracking-[0.1em] uppercase text-[#6B7A94] mb-2">Reference number</div>
                <div className="font-cabinet text-xl font-bold text-white mb-4">{refId}</div>
                <div className="space-y-2 text-left">
                  {summaryLines.map(([k, v]) => (
                    <div key={k} className="flex justify-between text-[12px]">
                      <span className="text-[#6B7A94]">{k}</span>
                      <span className="text-[#E8ECF2]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full bg-transparent text-[#6B7A94] text-[14px] font-medium py-3 border border-white/[0.07] transition-all duration-200 hover:text-[#E8ECF2] hover:border-white/20"
              >
                Close configurator
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#6B7A94] mb-3 flex items-center gap-2">
      <span className="block w-3 h-px bg-[#1e91bb]/60" />
      {children}
    </div>
  );
}

function OptionCard({ label, sub, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3.5 border transition-all duration-200 flex items-start justify-between gap-3 group ${
        active
          ? 'border-[#1e91bb]/40 bg-[#1e91bb]/08'
          : 'border-white/[0.07] bg-transparent hover:border-white/15 hover:bg-white/[0.02]'
      }`}
    >
      <div className="flex-1">
        <div className={`text-[14px] font-medium mb-0.5 transition-colors ${active ? 'text-[#E8ECF2]' : 'text-[#6B7A94] group-hover:text-[#E8ECF2]'}`}>
          {label}
        </div>
        <div className="text-[12px] text-[#2e3a4e] leading-relaxed">{sub}</div>
      </div>
      <div className={`w-4 h-4 rounded-full border mt-0.5 shrink-0 flex items-center justify-center transition-all ${
        active ? 'border-[#1e91bb] bg-[#1e91bb]' : 'border-white/[0.12]'
      }`}>
        {active && (
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
        )}
      </div>
    </button>
  );
}