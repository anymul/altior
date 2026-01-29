import React from 'react';

const VisionMission = () => {
    return (
        <main className="w-full flex flex-col items-center relative z-10 pt-32 pb-20">

            {/* Header */}
            <div className="max-w-7xl mx-auto px-8 w-full mb-20">
                <div
                    className="inline-flex items-center gap-2 border border-slate-700 bg-slate-800/50 px-3 py-1 mb-8 rounded-sm">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    <span className="font-mono text-slate-400 text-xs tracking-widest">ABOUT US</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
                    Vision &<br />Mission<span className="text-sky-600">.</span>
                </h1>
            </div>

            {/* Manifesto */}
            <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
                <div className="text-xl md:text-2xl leading-relaxed text-slate-300 font-light">
                    <p className="mb-8">
                        We believe that by liberating humanity from labor, we unlock the true potential of our species. The
                        mundane, the dangerous, and the repetitive are tasks for silicon, not soul.
                    </p>
                    <p>
                        Altior Sapiens Studio exists to bridge the gap between biological intent and mechanical action. We
                        are building the nervous system of the automated world.
                    </p>
                </div>
                <div className="border-l border-slate-800 pl-8 md:pl-12 flex flex-col justify-center">
                    <div className="text-sky-500 font-mono text-sm mb-4">CORE DIRECTIVE</div>
                    <blockquote className="text-4xl font-bold text-white italic">
                        "Elevate the Sapiens."
                    </blockquote>
                </div>
            </div>

            {/* Timeline */}
            <div className="w-full bg-zinc-900 border-t border-slate-800 py-32">
                <div className="max-w-7xl mx-auto px-8 w-full">
                    <h2 className="text-3xl font-light text-white mb-16">The Roadmap</h2>

                    <div className="relative border-l border-sky-900 ml-4 md:ml-0 space-y-16">

                        {/* Item 1 */}
                        <div className="relative pl-12 md:pl-24">
                            <div
                                className="absolute -left-[5px] top-2 w-3 h-3 bg-sky-500 rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]">
                            </div>
                            <div className="font-mono text-sky-500 text-sm mb-2">2023 [COMPLETED]</div>
                            <h3 className="text-2xl font-bold text-white mb-2">The AMR Genesis</h3>
                            <p className="text-slate-400 max-w-xl">Launch of our first autonomous mobile robots with swarm
                                intelligence. Zero-infrastructure deployment achieved.</p>
                        </div>

                        {/* Item 2 */}
                        <div className="relative pl-12 md:pl-24">
                            <div
                                className="absolute -left-[5px] top-2 w-3 h-3 bg-sky-500 rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]">
                            </div>
                            <div className="font-mono text-sky-500 text-sm mb-2">2024 [CURRENT]</div>
                            <h3 className="text-2xl font-bold text-white mb-2">Fleet Orchestration</h3>
                            <p className="text-slate-400 max-w-xl">Release of the centralized neural interface. Enabling
                                cross-vendor robot collaboration and unified API control.</p>
                        </div>

                        {/* Item 3 */}
                        <div className="relative pl-12 md:pl-24 opacity-50">
                            <div className="absolute -left-[5px] top-2 w-3 h-3 bg-slate-700 rounded-full"></div>
                            <div className="font-mono text-slate-500 text-sm mb-2">2026 [PLANNED]</div>
                            <h3 className="text-2xl font-bold text-white mb-2">Humanoid Integration</h3>
                            <p className="text-slate-400 max-w-xl">General-purpose bipedal androids for unstructured
                                environments. Early access pilot program initiates.</p>
                        </div>

                    </div>

                </div>
            </div>

        </main>
    );
};

export default VisionMission;
