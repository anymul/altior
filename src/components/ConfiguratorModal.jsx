import React, { useState, useEffect } from 'react';

const PRICING = {
    'Vector': 12000,
    'Teranaut': 18500,
    'color': { 'matte-black': 0, 'stark-white': 0, 'cyber-silver': 0 },
    'wheels': { 'indoor': 0, 'outdoor': 800, 'omni': 1500 },
    'sensor': { 'basic': 0, 'advanced': 2200 }
};

export default function ConfiguratorModal({ isOpen, onClose, initialModel }) {
    const [config, setConfig] = useState({
        model: 'Vector', // Default, will update when opened
        color: 'matte-black',
        wheels: 'indoor',
        sensor: 'basic'
    });
    const [activePanel, setActivePanel] = useState('config'); // 'config', 'details', 'success'
    const [orderDetails, setOrderDetails] = useState({ name: '', company: '', email: '' });
    const [orderId, setOrderId] = useState('');

    // Reset when modal opens
    useEffect(() => {
        if (isOpen && initialModel) {
            setConfig(prev => ({ ...prev, model: initialModel }));
            setActivePanel('config');
            setOrderDetails({ name: '', company: '', email: '' });
        }
    }, [isOpen, initialModel]);

    const calculatePrice = () => {
        let total = PRICING[config.model] || 0;
        total += PRICING.wheels[config.wheels];
        total += PRICING.sensor[config.sensor];
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(total);
    };

    const handleSelect = (group, value) => {
        setConfig(prev => ({ ...prev, [group]: value }));
    };

    const submitOrder = (e) => {
        e.preventDefault();
        const date = new Date();
        const rand = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        setOrderId(`ORD-${date.getFullYear()}-${rand}`);
        setActivePanel('success');
    };

    const getChassisColor = () => {
        if (config.color === 'stark-white') return { bg: '#f4f4f5', border: '#e4e4e7' };
        if (config.color === 'cyber-silver') return { bg: '#94a3b8', border: '#cbd5e1' };
        return { bg: '#27272a', border: '#52525b' }; // matte-black
    };

    const chassisStyle = getChassisColor();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] bg-black flex animate-[fadeIn_0.3s_ease-out]">

            {/* Close Button */}
            <button onClick={onClose} className="absolute top-8 right-8 z-[210] text-white hover:text-sky-400 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Left Box: Visualizer */}
            <div className="w-full md:w-3/4 bg-zinc-900 relative flex items-center justify-center overflow-hidden tech-grid shadow-inner">
                <div className="absolute w-[800px] h-[800px] bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="relative z-10 w-[400px] h-[400px] transition-all duration-500">
                    <div className="w-full h-full bg-slate-800 rounded-xl relative border border-slate-700 shadow-2xl flex items-center justify-center">
                        <span className="font-mono text-slate-600 tracking-widest">[ RENDER_VIEW_01 ]</span>
                        <div
                            className="absolute inset-4 border-2 rounded-lg transition-colors duration-500"
                            style={{ backgroundColor: chassisStyle.bg, borderColor: chassisStyle.border }}
                        ></div>
                        {/* Simple visual cues for other options could go here */}
                        {config.sensor === 'advanced' && (
                            <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-24 h-8 bg-slate-800 border border-sky-500/50 rounded-t-lg"></div>
                        )}
                    </div>
                </div>

                <div className="absolute bottom-12 left-12 z-20">
                    <h2 className="text-6xl font-bold text-white mb-2 tracking-tighter uppercase">{config.model}</h2>
                    <div className="flex items-end gap-4">
                        <span className="text-slate-400 font-mono text-sm">EST. PRICE</span>
                        <span className="text-sky-400 font-mono text-3xl">{calculatePrice()}</span>
                    </div>
                </div>
            </div>

            {/* Right Box: Controls */}
            <div className="w-full md:w-1/4 bg-zinc-950 border-l border-slate-800 p-8 overflow-y-auto relative no-scrollbar flex flex-col">

                {/* PANEL 1: CONFIG */}
                {activePanel === 'config' && (
                    <div className="flex flex-col h-full fade-in-panel">
                        <h3 className="text-xs font-mono text-sky-500 mb-8 tracking-[0.2em]">CONFIGURATION</h3>

                        {/* Chassis */}
                        <div className="mb-10">
                            <h4 className="text-white font-bold mb-4">Chassis Finish</h4>
                            <div className="grid grid-cols-3 gap-2">
                                {['matte-black', 'stark-white', 'cyber-silver'].map(c => (
                                    <button
                                        key={c}
                                        onClick={() => handleSelect('color', c)}
                                        className={`w-full aspect-square border transition rounded-sm flex items-center justify-center
                                            ${config.color === c ? 'bg-zinc-800 border-sky-500' : 'bg-zinc-900 border-slate-700 hover:border-white'}
                                        `}
                                    >
                                        <div className={`w-6 h-6 rounded-full border ${c === 'matte-black' ? 'bg-zinc-800 border-zinc-600' : c === 'stark-white' ? 'bg-white border-gray-300' : 'bg-slate-400 border-slate-300'}`}></div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Wheels */}
                        <div className="mb-10">
                            <h4 className="text-white font-bold mb-4">Mobility Layout</h4>
                            <div className="space-y-2">
                                <OptionBtn label="Indoor Slick" price={0} active={config.wheels === 'indoor'} onClick={() => handleSelect('wheels', 'indoor')} />
                                <OptionBtn label="All-Terrain Tread" price={800} active={config.wheels === 'outdoor'} onClick={() => handleSelect('wheels', 'outdoor')} />
                                <OptionBtn label="Omni-Mecanum" price={1500} active={config.wheels === 'omni'} onClick={() => handleSelect('wheels', 'omni')} />
                            </div>
                        </div>

                        {/* Sensors */}
                        <div className="mb-10">
                            <h4 className="text-white font-bold mb-4">Sensor Array</h4>
                            <div className="space-y-2">
                                <OptionBtn label="LIDAR Only" price={0} active={config.sensor === 'basic'} onClick={() => handleSelect('sensor', 'basic')} />
                                <OptionBtn label="LIDAR + Vision" price={2200} active={config.sensor === 'advanced'} onClick={() => handleSelect('sensor', 'advanced')} />
                            </div>
                        </div>

                        <div className="mt-auto pt-8 border-t border-slate-800">
                            <button onClick={() => setActivePanel('details')} className="w-full bg-white text-black font-bold py-4 hover:bg-sky-400 hover:text-white transition uppercase tracking-widest text-sm">
                                Confirm Spec
                            </button>
                        </div>
                    </div>
                )}

                {/* PANEL 2: DETAILS */}
                {activePanel === 'details' && (
                    <div className="flex flex-col h-full fade-in-panel">
                        <button onClick={() => setActivePanel('config')} className="text-xs font-mono text-slate-500 mb-8 hover:text-white transition flex items-center gap-2">
                            &lt;- BACK TO CONFIG
                        </button>
                        <h3 className="text-2xl font-bold text-white mb-6">Order Details</h3>
                        <form onSubmit={submitOrder} className="space-y-6">
                            <Input label="FULL NAME" value={orderDetails.name} onChange={e => setOrderDetails({ ...orderDetails, name: e.target.value })} />
                            <Input label="COMPANY" value={orderDetails.company} onChange={e => setOrderDetails({ ...orderDetails, company: e.target.value })} />
                            <Input label="WORK EMAIL" type="email" value={orderDetails.email} onChange={e => setOrderDetails({ ...orderDetails, email: e.target.value })} />

                            <div className="pt-8 mt-auto">
                                <button type="submit" className="w-full bg-sky-600 text-white font-bold py-4 hover:bg-sky-500 transition uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(2,132,199,0.3)]">
                                    Request Quote
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* PANEL 3: SUCCESS */}
                {activePanel === 'success' && (
                    <div className="flex flex-col h-full items-center justify-center text-center fade-in-panel">
                        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Order Received</h3>
                        <p className="text-slate-400 text-sm mb-8">Our sales team will contact you shortly.</p>

                        <div className="bg-zinc-900 border border-slate-800 p-4 w-full text-left mb-8">
                            <div className="text-xs text-slate-500 font-mono mb-1">ORDER ID</div>
                            <div className="text-sky-400 font-mono text-xl tracking-widest">{orderId}</div>
                        </div>

                        <button onClick={onClose} className="w-full border border-slate-600 text-white font-bold py-4 hover:bg-white hover:text-black transition uppercase tracking-widest text-sm">
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

function OptionBtn({ label, price, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left p-4 border transition flex justify-between items-center group
                ${active ? 'border-sky-500 bg-zinc-800' : 'border-slate-800 bg-zinc-900/50 hover:bg-zinc-800'}
            `}
        >
            <span className="text-sm text-slate-300 group-hover:text-white">{label}</span>
            <span className="text-xs font-mono text-slate-500">+ ${price}</span>
        </button>
    );
}

function Input({ label, value, onChange, type = "text" }) {
    return (
        <div>
            <label className="block text-slate-500 text-xs font-mono mb-2">{label}</label>
            <input
                type={type}
                required
                value={value}
                onChange={onChange}
                className="w-full bg-transparent border-b border-slate-700 py-2 text-white outline-none focus:border-sky-500 transition placeholder-slate-800"
            />
        </div>
    );
}
