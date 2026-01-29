import React from 'react';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Transmission Received. Standby for Acknowledge.');
    };

    return (
        <main className="w-full flex flex-col lg:flex-row min-h-screen pt-20">
            {/* Left: Info & Locations */}
            <div className="lg:w-1/2 bg-black border-r border-slate-800 p-8 md:p-20 pt-10 lg:pt-32 flex flex-col">
                <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-8 text-white">
                    Contact<br />Access<span className="text-sky-600">.</span>
                </h1>
                <p className="text-slate-400 text-lg mb-16 max-w-md">
                    Initiate a secure handshake protocol with our team. We are ready to integrate.
                </p>

                <div className="space-y-12 mt-auto">
                    <div>
                        <div className="text-sky-500 font-mono text-xs mb-2">HEADQUARTERS</div>
                        <div className="text-white text-xl font-bold">Gandhinagar, India</div>
                        <div className="text-slate-500">302, IIEC IIT Gandhinagar, Research Park, IIT Gandhinagar</div>
                    </div>

                </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:w-1/2 bg-zinc-900/50 p-8 md:p-20 pt-10 lg:pt-32 flex flex-col justify-center">
                <form className="max-w-md w-full mx-auto space-y-8"
                    onSubmit={handleSubmit}>

                    <div className="group relative">
                        <label
                            className="block text-slate-500 text-xs font-mono mb-2 group-focus-within:text-sky-500 transition">IDENTITY</label>
                        <input type="text" placeholder="Full Name"
                            className="w-full bg-black border-b border-slate-700 text-white p-4 outline-none focus:border-sky-500 transition placeholder-slate-700 text-lg" />
                    </div>

                    <div className="group relative">
                        <label
                            className="block text-slate-500 text-xs font-mono mb-2 group-focus-within:text-sky-500 transition">SIGNAL_SOURCE</label>
                        <input type="email" placeholder="Email Address"
                            className="w-full bg-black border-b border-slate-700 text-white p-4 outline-none focus:border-sky-500 transition placeholder-slate-700 text-lg" />
                    </div>

                    <div className="group relative">
                        <label
                            className="block text-slate-500 text-xs font-mono mb-2 group-focus-within:text-sky-500 transition">TRANSMISSION</label>
                        <textarea rows="4" placeholder="How can we assist?"
                            className="w-full bg-black border-b border-slate-700 text-white p-4 outline-none focus:border-sky-500 transition placeholder-slate-700 text-lg resize-none"></textarea>
                    </div>

                    <button type="submit"
                        className="group relative inline-flex items-center gap-4 px-8 py-4 bg-white text-black font-bold font-mono hover:bg-sky-500 hover:text-white transition w-full justify-center mt-8 overflow-hidden">
                        <span className="relative z-10">INITIATE UPLINK</span>
                        <div
                            className="absolute inset-0 bg-sky-600 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                        </div>
                    </button>

                </form>
            </div>
        </main>
    );
};

export default Contact;
