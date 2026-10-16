import React, { useState } from 'react';

const ACCENT = '#f5b02e';

function formatINR(number) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(number);
}

export default function ROICalculator({ onClose }) {
    // Animation State
    const [isClosing, setIsClosing] = useState(false);

    // Input States
    const [waitersReplaced, setWaitersReplaced] = useState(2);
    const [monthlySalary, setMonthlySalary] = useState(15000);
    const [turnoverRate, setTurnoverRate] = useState(73);
    const [hiringCost, setHiringCost] = useState(25000);
    const [robotCost, setRobotCost] = useState(750000);

    // Derived Calculations
    const annualSalarySaved = waitersReplaced * monthlySalary * 12;
    const expectedHiresPerYear = waitersReplaced * (turnoverRate / 100);
    const annualHiringSaved = expectedHiresPerYear * hiringCost;
    const totalAnnualSavings = annualSalarySaved + annualHiringSaved;

    const monthlySavings = totalAnnualSavings / 12;
    const paybackMonths = monthlySavings > 0 ? (robotCost / monthlySavings).toFixed(1) : 0;

    const threeYearSavings = totalAnnualSavings * 3;
    const threeYearCosts = robotCost + 50000;
    const threeYearProfit = threeYearSavings - threeYearCosts;

    // Handle smooth close
    const handleClose = () => {
        setIsClosing(true);
        // Wait for the exit animation to complete (400ms) before unmounting
        setTimeout(() => {
            onClose();
        }, 400);
    };

    // Helper for rendering sliders
    const SliderRow = ({ label, helper, min, max, step, val, setVal, formatVal }) => (
        <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div>
                    <div style={{ color: '#fff', fontSize: '15px', fontWeight: 600 }}>{label}</div>
                    {helper && <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginTop: '4px', maxWidth: '300px' }}>{helper}</div>}
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '4px', color: ACCENT, fontWeight: 700, fontSize: '15px' }}>
                    {formatVal(val)}
                </div>
            </div>
            <input
                type="range"
                min={min} max={max} step={step}
                value={val}
                onChange={(e) => setVal(Number(e.target.value))}
                style={{ width: '100%', accentColor: ACCENT, cursor: 'pointer' }}
            />
        </div>
    );

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>

            {/* Modal Animations */}
            <style>{`
                /* Opening Keyframes */
                @keyframes roi-fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes roi-slide-up {
                    from { opacity: 0; transform: translateY(40px) scale(0.96); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                
                /* Closing Keyframes */
                @keyframes roi-fade-out {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                @keyframes roi-slide-down {
                    from { opacity: 1; transform: translateY(0) scale(1); }
                    to { opacity: 0; transform: translateY(40px) scale(0.96); }
                }

                /* Apply Classes */
                .roi-backdrop-open {
                    animation: roi-fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .roi-modal-open {
                    animation: roi-slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                
                .roi-backdrop-close {
                    animation: roi-fade-out 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .roi-modal-close {
                    animation: roi-slide-down 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                @media (max-width: 800px) {
                    .roi-modal-open, .roi-modal-close { grid-template-columns: 1fr !important; }
                }
            `}</style>

            {/* Backdrop */}
            <div
                className={isClosing ? "roi-backdrop-close" : "roi-backdrop-open"}
                style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
                onClick={handleClose}
            />

            {/* Modal Container */}
            <div
                className={isClosing ? "roi-modal-close" : "roi-modal-open"}
                style={{
                    position: 'relative',
                    background: '#0c2420',
                    border: '1px solid rgba(255,255,255,0.1)',
                    width: '100%',
                    maxWidth: '1000px',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1px',
                    fontFamily: 'var(--font-body)',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.5)'
                }}
            >

                {/* Close Button */}
                <button
                    onClick={handleClose}
                    style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#fff', fontSize: '28px', cursor: 'pointer', zIndex: 10, transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => e.target.style.color = ACCENT}
                    onMouseLeave={(e) => e.target.style.color = '#fff'}
                >
                    &times;
                </button>

                {/* Left Panel: Inputs */}
                <div style={{ background: '#123631', padding: 'clamp(24px, 4vw, 40px)' }}>
                    <h2 style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em",  color: '#fff', fontSize: '24px', fontWeight: 700, marginBottom: '32px' }}>Interactive ROI Calculator</h2>

                    <SliderRow
                        label="Waiters Replaced"
                        helper="Handles the running load of 1.5 to 2 staff members."
                        min={1} max={5} step={0.5} val={waitersReplaced} setVal={setWaitersReplaced}
                        formatVal={(v) => `${v} Staff`}
                    />
                    <SliderRow
                        label="Monthly Salary per Waiter"
                        min={10000} max={25000} step={500} val={monthlySalary} setVal={setMonthlySalary}
                        formatVal={formatINR}
                    />
                    <SliderRow
                        label="Staff Leaving Rate (Yearly)"
                        helper="In India, about 73% of restaurant staff leave every year."
                        min={30} max={100} step={1} val={turnoverRate} setVal={setTurnoverRate}
                        formatVal={(v) => `${v}%`}
                    />
                    <SliderRow
                        label="Cost to Hire & Train New Staff"
                        min={5000} max={50000} step={1000} val={hiringCost} setVal={setHiringCost}
                        formatVal={formatINR}
                    />
                    <SliderRow
                        label="System Investment"
                        helper="One-time cost. Includes 2 years of free maintenance."
                        min={400000} max={1000000} step={25000} val={robotCost} setVal={setRobotCost}
                        formatVal={formatINR}
                    />
                </div>

                {/* Right Panel: Results */}
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: 'clamp(24px, 4vw, 40px)', display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Desktop Output Banner */}
                    <div style={{ background: 'rgba(245,176,46,0.12)', border: `1px solid ${ACCENT}`, padding: '24px', borderRadius: '4px' }}>
                        <div style={{ color: ACCENT, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '8px' }}>
                            Time to Recover Cost
                        </div>
                        <div style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em",  color: '#fff', fontSize: '42px', fontWeight: 800, lineHeight: 1 }}>
                            {paybackMonths} mo
                        </div>
                        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginTop: '12px' }}>
                            After this, it's pure profit.
                        </div>
                    </div>

                    {/* Savings Breakdown Panel */}
                    <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '24px', background: '#123631' }}>
                        <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Your Savings Breakdown</h3>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
                            <span>Salaries Saved (Yearly)</span>
                            <span style={{ color: '#fff' }}>{formatINR(annualSalarySaved)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>
                            <span>Hiring Costs Avoided</span>
                            <span style={{ color: '#fff' }}>{formatINR(annualHiringSaved)}</span>
                        </div>
                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontSize: '16px', fontWeight: 700 }}>
                            <span>Total Saved Every Year</span>
                            <span style={{ color: ACCENT }}>{formatINR(totalAnnualSavings)}</span>
                        </div>
                    </div>

                    {/* Desktop Profit Card */}
                    <div style={{ border: '1px solid rgba(16, 185, 129, 0.3)', padding: '24px', background: 'rgba(16, 185, 129, 0.05)' }}>
                        <div style={{ color: '#10b981', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '8px' }}>
                            Pure Profit Over 3 Years
                        </div>
                        <div style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em",  color: '#10b981', fontSize: '36px', fontWeight: 800, lineHeight: 1 }}>
                            {formatINR(threeYearProfit)}
                        </div>
                        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginTop: '12px', lineHeight: 1.5 }}>
                            Money left in your pocket after paying for the system and year-3 maintenance.
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}