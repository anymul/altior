import { useState } from 'react';

// Web3Forms access keys are designed to be public (they ship in the browser).
// To restrict where the key works, set the allowed domain in the Web3Forms dashboard.
// Each form has its own key, so submissions are routed and tracked separately.
// Override any of them per environment with VITE_W3F_DEMO_KEY, VITE_W3F_QUOTE_KEY, VITE_W3F_CONTACT_KEY.
const ACCESS_KEYS = {
    demo: import.meta.env.VITE_W3F_DEMO_KEY || 'b310738b-6605-4a40-a9ec-38d73a5a9469',
    quote: import.meta.env.VITE_W3F_QUOTE_KEY || 'a8d46163-1e71-4eee-b2c6-a1876d72f7d9',
    contact: import.meta.env.VITE_W3F_CONTACT_KEY || '37f78ff7-7d58-465a-8cdd-8981a595e30b',
};
const ENDPOINT = 'https://api.web3forms.com/submit';

export const FALLBACK_EMAIL = 'contact@thealtiorstudio.com';

export async function sendForm(form, { subject, fields, replyTo }) {
    const accessKey = ACCESS_KEYS[form];
    if (!accessKey) throw new Error(`Unknown form: ${form}`);
    const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
            access_key: accessKey,
            subject,
            from_name: 'Altior Studios website',
            ...(replyTo ? { email: replyTo } : {}),
            ...fields,
        }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
        throw new Error(data.message || 'The form could not be sent.');
    }
}

// form: 'demo' | 'quote' | 'contact'
// status: 'idle' | 'sending' | 'sent' | 'error'
export function useFormSubmit(formName) {
    const [status, setStatus] = useState('idle');

    const submit = async (e, build) => {
        e.preventDefault();
        const form = e.currentTarget;
        // Hidden honeypot: real people never tick it, bots usually do.
        if (form.elements.botcheck?.checked) return;
        setStatus('sending');
        try {
            await sendForm(formName, build());
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    return { status, submit, reset: () => setStatus('idle') };
}
