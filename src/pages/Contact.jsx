import React, { useState } from 'react';
import { useFormSubmit, FALLBACK_EMAIL } from '../lib/web3forms';
import '../styles/home.css';
import '../styles/pages.css';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const message = useFormSubmit('contact');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => message.submit(e, () => ({
        subject: `Website message from ${form.name}`,
        replyTo: form.email,
        fields: { name: form.name, message: form.message },
    }));

    return (
        <div className="hm pg-contact">
            <section className="pg-contact-side">
                <h1>Talk to our team.</h1>
                <p className="hm-lede">
                    Tell us about your business and we will help you work out which robot fits where.
                </p>
                <dl className="pg-contact-facts">
                    <div>
                        <dt>Email</dt>
                        <dd><a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a></dd>
                    </div>
                    <div>
                        <dt>Headquarters</dt>
                        <dd>
                            302, IIEC IIT Gandhinagar,<br />
                            Research Park, IIT Gandhinagar,<br />
                            Gandhinagar, India
                        </dd>
                    </div>
                </dl>
            </section>

            <section className="pg-contact-main">
                <form className="pg-form" onSubmit={handleSubmit}>
                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
                    <h2>Send us a message</h2>
                    <div className="hm-field">
                        <label htmlFor="contact-name">Full name</label>
                        <input id="contact-name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} required />
                    </div>
                    <div className="hm-field">
                        <label htmlFor="contact-email">Work email</label>
                        <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="hm-field">
                        <label htmlFor="contact-message">How can we help?</label>
                        <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="hm-btn hm-btn-ink" disabled={message.status === 'sending' || message.status === 'sent'}>
                        {message.status === 'sending' ? 'Sending…' : message.status === 'sent' ? 'Message sent' : 'Send message'}
                    </button>
                    {message.status === 'sent' && (
                        <p className="hm-sent" role="status">Thanks, {form.name.split(' ')[0]}. Your message has been sent and we will reply to {form.email}.</p>
                    )}
                    {message.status === 'error' && (
                        <p className="hm-sent hm-error" role="alert">
                            Something went wrong and your message was not sent. Please try again, or email {FALLBACK_EMAIL}.
                        </p>
                    )}
                </form>
            </section>
        </div>
    );
}
