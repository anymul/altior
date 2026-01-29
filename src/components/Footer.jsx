import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full bg-zinc-900 border-t border-slate-800 text-slate-400 font-sans text-sm py-12 px-8 z-50 relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

                {/* Brand */}
                <div className="col-span-1 md:col-span-1">
                    <div className="text-white text-lg tracking-[0.2em] font-light uppercase mb-6">Altior</div>
                    <p className="mb-4">
                        Building the nervous system of the automated world.
                    </p>
                    <div className="flex gap-4">
                        {/* Social Placeholders */}
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 hover:text-white transition cursor-pointer">
                            <span className="font-mono text-xs">LI</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 hover:text-white transition cursor-pointer">
                            <span className="font-mono text-xs">X</span>
                        </div>
                    </div>
                </div>

                {/* Links 1 */}
                <div>
                    <h4 className="text-white font-bold mb-6">Products</h4>
                    <ul className="space-y-3">
                        <li><a href="/amr" className="hover:text-sky-400 transition">AMRs</a></li>
                        <li><span className="opacity-50 cursor-not-allowed">Humanoids</span></li>
                        <li><span className="opacity-50 cursor-not-allowed">Actuators</span></li>
                    </ul>
                </div>

                {/* Links 2 */}
                <div>
                    <h4 className="text-white font-bold mb-6">Company</h4>
                    <ul className="space-y-3">
                        <li><a href="/vision-mission" className="hover:text-sky-400 transition">Vision & Mission</a></li>
                        <li><a href="/careers" className="hover:text-sky-400 transition">Careers <span className="text-xs bg-sky-900 text-sky-300 px-1 rounded ml-1">HIRING</span></a></li>
                        <li><a href="/ethics" className="hover:text-sky-400 transition">Ethics</a></li>
                        <li><a href="/contact" className="hover:text-sky-400 transition">Contact</a></li>
                    </ul>
                </div>

                {/* Legal / Contact */}
                <div>
                    <h4 className="text-white font-bold mb-6">Legal</h4>
                    <ul className="space-y-3">
                        <li><span className="hover:text-white transition cursor-pointer">Privacy Policy</span></li>
                        <li><span className="hover:text-white transition cursor-pointer">Terms of Service</span></li>
                    </ul>
                    <div className="mt-6 pt-6 border-t border-slate-800">
                        <div className="font-mono text-xs text-slate-500">
                            &copy; {new Date().getFullYear()} Altior Sapiens Studio.<br />All Systems Operational.
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
