import React from 'react';

const ComingSoon = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('You have been added to the clearance list.');
    };

    return (
        <main className="h-screen w-full flex flex-col items-center justify-center relative px-4 overflow-hidden">
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-900/10 rounded-full blur-[100px] pointer-events-none">
            </div>

            <div className="z-10 text-center max-w-2xl">
                {/* Badge */}
                <div
                    className="inline-flex items-center gap-2 border border-yellow-900 bg-yellow-900/10 px-3 py-1 mb-8 rounded-sm">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
                    <span className="font-mono text-yellow-500 text-xs tracking-widest">FABRICATION IN PROGRESS</span>
                </div>

                {/* Title */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white">
                    Protocol <span className="text-sky-600">Offline.</span>
                </h1>

                {/* Text */}
                <p className="text-slate-400 text-lg md:text-xl mb-12 font-light leading-relaxed">
                    This sector of the Altior architecture is being forged. Our engineers are finalizing the neural pathways
                    to fuse control logic with physical reality.
                </p>

                {/* Boot Log */}
                <div
                    className="bg-black/80 border border-slate-800 p-6 rounded-lg text-left font-mono text-xs md:text-sm text-slate-400 mb-12 max-w-lg mx-auto shadow-2xl backdrop-blur-sm">
                    <div className="mb-2 border-b border-slate-800 pb-2 text-slate-600 flex justify-between">
                        <span>KERNEL_LOG_v2.4</span>
                        <span>root@altior-core</span>
                    </div>
                    <div className="space-y-1">
                        <div className="flex justify-between"><span className="text-green-500">✓ INIT_SEQUENCE</span>
                            <span>COMPLETE</span></div>
                        <div className="flex justify-between"><span className="text-green-500">✓ SECURE_HANDSHAKE</span>
                            <span>ESTABLISHED</span></div>
                        <div className="flex justify-between"><span className="text-green-500">✓ SENSOR_BUS_SYNC</span>
                            <span>LOCKED</span></div>
                        <div className="flex justify-between"><span className="text-green-500">✓ CONTROL_LOOP_TUNING</span>
                            <span>CONVERGING</span></div>
                        <div className="flex justify-between"><span className="text-yellow-500">➜ MODEL_DEPLOYMENT</span> <span
                            className="animate-pulse">PENDING...</span></div>
                        <div className="flex justify-between"><span className="text-yellow-500">➜ SAFETY_WATCHDOG</span> <span
                            className="animate-pulse">RUNNING...</span></div>
                        <div className="flex justify-between opacity-50"><span>... RELIABILITY_BURNIN</span> <span>QUEUED</span>
                        </div>
                    </div>
                </div>

                {/* Email Capture */}
                <div className="max-w-md mx-auto relative group">
                    <div
                        className="absolute -inset-1 bg-gradient-to-r from-sky-600 to-blue-600 rounded opacity-20 group-hover:opacity-40 transition duration-500 blur">
                    </div>
                    <form className="relative flex bg-black border border-slate-700 rounded overflow-hidden"
                        onSubmit={handleSubmit}>
                        <div
                            className="bg-slate-900 px-4 py-3 border-r border-slate-700 font-mono text-slate-500 text-sm flex items-center select-none">
                            usr@altior:~$
                        </div>
                        <input type="email" placeholder="enter_email_for_updates"
                            className="w-full bg-transparent text-white px-4 py-3 outline-none font-mono text-sm placeholder-slate-600"
                            required />
                        <button type="submit"
                            className="px-6 py-3 bg-slate-800 hover:bg-sky-600 hover:text-white transition text-slate-400 font-mono text-xs font-bold uppercase tracking-wider border-l border-slate-700">
                            Enter
                        </button>
                    </form>
                </div>

            </div>
        </main>
    );
};

export default ComingSoon;
