import React, { useState } from 'react';
import ConfiguratorModal from '../components/ConfiguratorModal';

export default function AMR() {
    const [configOpen, setConfigOpen] = useState(false);
    const [selectedModel, setSelectedModel] = useState('Vector');

    const openConfigurator = (model) => {
        setSelectedModel(model);
        setConfigOpen(true);
    };

    return (
        <>
            <ConfiguratorModal
                isOpen={configOpen}
                onClose={() => setConfigOpen(false)}
                initialModel={selectedModel}
            />

            <section className="h-screen w-full relative flex items-center tech-grid pt-20">
                <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 w-full items-center z-10">
                    {/* Left: Specs & Title */}
                    <div>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-white">Chetak<span className="text-sky-600">.</span></h1>
                        <p className="text-xl text-slate-400 mb-8 max-w-md border-l-2 border-slate-700 pl-6">
                            Built to Move Intelligently.
                        </p>
                        <div className="max-w-xs font-mono text-sm">
                            <div className="flex gap-4 mb-4">
                                <div className="flex-1 border border-slate-800 p-4 text-center">
                                    <div className="text-sky-500 text-xs mb-1">PAYLOAD</div>
                                    <div className="text-white text-xl">60 KG</div>
                                </div>
                                <div className="flex-1 border border-slate-800 p-4 text-center">
                                    <div className="text-sky-500 text-xs mb-1">RUNTIME</div>
                                    <div className="text-white text-xl">13 HRS</div>
                                </div>
                            </div>
                            <div className="w-2/3 mx-auto border border-sky-900/50 bg-sky-900/10 p-4 text-center">
                                <div className="text-sky-500 text-xs mb-1">MAX SPEED</div>
                                <div className="text-white text-xl">1.0 M/S</div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Video Container */}
                    <div className="h-[400px] lg:h-[500px] w-full relative border border-slate-800 bg-slate-900 group overflow-hidden">
                        <div className="absolute w-full h-[2px] bg-sky-500 shadow-[0_0_15px_#38bdf8] animate-scan opacity-50 z-20 pointer-events-none"></div>
                        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500">
                            <source src="https://res.cloudinary.com/dv4ncyc1h/video/upload/v1768869734/Generated_File_January_20_2026_-_5_26AM_lsvpup.mp4" type="video/mp4" />
                        </video>
                        <div className="absolute bottom-4 left-4 font-mono text-[10px] text-sky-600 z-30">
                            MODE: AUTONOMOUS<br />Navigation: Running
                        </div>
                    </div>
                </div>
            </section>

            {/* EDITIONS */}
            <section className="min-h-[80vh] border-t border-slate-900 bg-black py-20">
                <div className="max-w-7xl mx-auto px-8 h-full flex flex-col">
                    <h2 className="text-3xl font-light mb-12 text-white">Select Edition</h2>

                    <div className="compare-container flex flex-col md:flex-row gap-4 min-h-[600px] w-full">
                        {/* VECTOR */}
                        <div className="variant-card border border-slate-800 bg-slate-900/20 p-8 flex flex-col justify-between relative overflow-hidden group">
                            <div className="z-10">
                                <div className="text-slate-500 font-mono text-sm mb-2">INTRALOGISTICS</div>
                                <h3 className="text-4xl font-bold text-white mb-6">Vector</h3>
                                <div className="space-y-6 font-mono text-sm text-slate-300">
                                    <div><div className="text-white font-bold mb-1">A-to-B HAULING</div><p className="text-slate-500 text-xs">Takes items from kitchen to table autonomously.</p></div>
                                    <div><div className="text-white font-bold mb-1">STABILIZED MOTION</div><p className="text-slate-500 text-xs">Smooth acceleration curves for liquids.</p></div>
                                    <div><div className="text-white font-bold mb-1">DYNAMIC REROUTING</div><p className="text-slate-500 text-xs">Instantly calculates new paths in crowds.</p></div>
                                </div>
                            </div>
                            <div className="z-10 mt-10">
                                <button onClick={() => openConfigurator('Vector')} className="w-full border border-slate-600 py-4 hover:bg-white hover:text-black transition font-bold font-mono uppercase text-white">
                                    Build Your Vector
                                </button>
                            </div>
                        </div>

                        {/* TERANAUT */}
                        <div className="variant-card border border-sky-900/30 bg-sky-900/5 p-8 flex flex-col justify-between relative overflow-hidden group">
                            <div className="absolute -right-20 -top-20 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
                            <div className="z-10">
                                <div className="text-sky-500 font-mono text-sm mb-2">AREA COVERAGE</div>
                                <h3 className="text-4xl font-bold text-white mb-6">Teranaut</h3>
                                <div className="space-y-6 font-mono text-sm text-slate-300">
                                    <div><div className="text-white font-bold mb-1">SYSTEMATIC COVERAGE</div><p className="text-sky-900/80 text-xs group-hover:text-slate-500 transition">Follows rigorous "lawnmower" patterns.</p></div>
                                    <div><div className="text-white font-bold mb-1">PRECISION EDGE TRACKING</div><p className="text-sky-900/80 text-xs group-hover:text-slate-500 transition">Hugs walls and navigates around pillars.</p></div>
                                    <div><div className="text-white font-bold mb-1">SCHEDULED AUTONOMY</div><p className="text-sky-900/80 text-xs group-hover:text-slate-500 transition">Runs automatically during night shifts.</p></div>
                                </div>
                            </div>
                            <div className="z-10 mt-10">
                                <button onClick={() => openConfigurator('Teranaut')} className="w-full bg-sky-600 py-4 hover:bg-sky-500 transition font-bold font-mono text-white shadow-[0_0_20px_rgba(2,132,199,0.3)] uppercase">
                                    Build Your Teranaut
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
