import React from 'react';

const Updates = () => {
    return (
        <main className="w-full flex flex-col items-center justify-center min-h-[80vh] relative z-10 pt-32 pb-20">

            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-900/5 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Header */}
            <div className="max-w-4xl mx-auto px-8 w-full text-center relative z-20">

                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
                    Updates<span className="text-sky-600">.</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">
                    We are currently synchronizing with the neural network.
                    <br />
                    Latest transmissions will appear here shortly.
                </p>

                <div className="inline-block border border-slate-700 rounded-full px-6 py-2">
                    <span className="font-mono text-sky-500 text-sm animate-pulse">>> SYSTEM_STANDBY</span>
                </div>
            </div>

        </main>
    );
};

export default Updates;
