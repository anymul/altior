import React from 'react';

const Solutions = () => {
    return (
        <main className="w-full flex flex-col items-center relative z-10 pt-32 pb-20">

            {/* Header */}
            <div className="max-w-7xl mx-auto px-8 w-full mb-20">
                <div className="inline-flex items-center gap-2 border border-sky-400 bg-sky-400/10 px-3 py-1 mb-8 rounded-sm">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></span>
                    <span className="font-mono text-sky-400 text-xs tracking-widest">ECOSYSTEM</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-white max-w-4xl">
                    Total Fleet<br /><span className="text-sky-600">Orchestration.</span>
                </h1>
                <p
                    className="text-slate-400 text-xl md:text-2xl font-light leading-relaxed max-w-2xl border-l-2 border-slate-800 pl-6">
                    A unified neural interface for your entire robotic workforce. Control, analyze, and optimize from a
                    single pane of glass.
                </p>
            </div>

            {/* 3-Column Feature Grid */}
            <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
                {/* Card 1 */}
                <div className="border border-slate-800 bg-slate-900/40 p-8 hover:border-sky-600 transition duration-500 group">
                    <div className="text-sky-500 font-mono text-xs mb-4">01_CONTROL</div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-sky-400 transition">Swarm Logic</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Our decentralized hive-mind algorithms allow AMRs to negotiate right-of-way in milliseconds,
                        eliminating bottlenecks without central server dependency.
                    </p>
                    <div className="w-full h-[1px] bg-slate-800 group-hover:bg-sky-900 transition mb-4"></div>
                    <ul className="text-xs text-slate-500 font-mono space-y-2">
                        <li className="flex justify-between"><span>LATENCY</span> <span className="text-white">
                            &lt;10ms</span>
                        </li>
                        <li className="flex justify-between"><span>NODES</span> <span className="text-white">Unlimited</span></li>
                    </ul>
                </div>

                {/* Card 2 */}
                <div className="border border-slate-800 bg-slate-900/40 p-8 hover:border-sky-600 transition duration-500 group">
                    <div className="text-sky-500 font-mono text-xs mb-4">02_INTEGRATE</div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-sky-400 transition">Universal API</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Plug-and-play integration with existing ERP, WMS, and MES systems. RESTful endpoints and WebSocket
                        streams for real-time telemetry.
                    </p>
                    <div className="w-full h-[1px] bg-slate-800 group-hover:bg-sky-900 transition mb-4"></div>
                    <ul className="text-xs text-slate-500 font-mono space-y-2">
                        <li className="flex justify-between"><span>OPC UA</span> <span className="text-white">Native</span></li>
                        <li className="flex justify-between"><span>ROS 2</span> <span className="text-white">Supported</span></li>
                    </ul>
                </div>

                {/* Card 3 */}
                <div className="border border-slate-800 bg-slate-900/40 p-8 hover:border-sky-600 transition duration-500 group">
                    <div className="text-sky-500 font-mono text-xs mb-4">03_ANALYZE</div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-sky-400 transition">Predictive Ops</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Self-learning maintenance models predict component failure weeks in advance. Automated rerouting
                        during charging cycles ensures 24/7 uptime.
                    </p>
                    <div className="w-full h-[1px] bg-slate-800 group-hover:bg-sky-900 transition mb-4"></div>
                    <ul className="text-xs text-slate-500 font-mono space-y-2">
                        <li className="flex justify-between"><span>UPTIME</span> <span className="text-white">99.99%</span></li>
                        <li className="flex justify-between"><span>SAVES</span> <span className="text-white">-40% OpEx</span></li>
                    </ul>
                </div>
            </div>

            {/* SECTORS SECTION */}
            <div className="max-w-7xl mx-auto px-8 w-full border-t border-slate-900 pt-20">
                <div className="mb-16">
                    <h2 className="text-4xl font-bold text-white mb-6">Sectors We <span className="text-sky-600">Power</span>.</h2>
                    <p className="text-slate-400 max-w-2xl">
                        Deploying autonomous agents across diverse physical environments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Service Industry */}
                    <div className="bg-zinc-900/40 border border-slate-800 p-8 hover:border-sky-600 transition group h-full flex flex-col">
                        <div className="text-sky-500 font-mono text-2xl mb-4 group-hover:scale-110 transition-transform origin-left">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Service Industry</h3>
                        <p className="text-slate-500 text-sm flex-grow">
                            Restaurants, Hotels, Cafes.
                        </p>
                        <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-mono text-sky-900 group-hover:text-sky-400 transition">
                            HOSPITALITY_AUTO
                        </div>
                    </div>

                    {/* Health Industry */}
                    <div className="bg-zinc-900/40 border border-slate-800 p-8 hover:border-sky-600 transition group h-full flex flex-col">
                        <div className="text-sky-500 font-mono text-2xl mb-4 group-hover:scale-110 transition-transform origin-left">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Health Industry</h3>
                        <p className="text-slate-500 text-sm flex-grow">
                            Hospitals, Research Labs.
                        </p>
                        <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-mono text-sky-900 group-hover:text-sky-400 transition">
                            STERILE_TRANSPORT
                        </div>
                    </div>

                    {/* Warehouses */}
                    <div className="bg-zinc-900/40 border border-slate-800 p-8 hover:border-sky-600 transition group h-full flex flex-col">
                        <div className="text-sky-500 font-mono text-2xl mb-4 group-hover:scale-110 transition-transform origin-left">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Warehouses</h3>
                        <p className="text-slate-500 text-sm flex-grow">
                            Logistics Management.
                        </p>
                        <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-mono text-sky-900 group-hover:text-sky-400 transition">
                            FLEET_LOGISTICS
                        </div>
                    </div>

                    {/* Mines */}
                    <div className="bg-zinc-900/40 border border-slate-800 p-8 hover:border-sky-600 transition group h-full flex flex-col">
                        <div className="text-sky-500 font-mono text-2xl mb-4 group-hover:scale-110 transition-transform origin-left">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Mines</h3>
                        <p className="text-slate-500 text-sm flex-grow">
                            Exploration, Mapping, Payload.
                        </p>
                        <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-mono text-sky-900 group-hover:text-sky-400 transition">
                            HAZARD_OPS
                        </div>
                    </div>

                </div>
            </div>

        </main>
    );
};

export default Solutions;
