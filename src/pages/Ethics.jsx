import React from 'react';
import '../styles/home.css';
import '../styles/pages.css';

// Headings and tags are the company's own wording. The body text is written to read like a person talking.
const LAWS = [
    {
        n: 'I',
        title: 'No Harm',
        desc: 'Our robots will never hurt a person, and they will never stand by while someone is put at risk. That promise is built into our LiDAR reflex loops, so it is part of how the robot reacts, not an option someone can turn off.',
    },
    {
        n: 'II',
        title: 'Obedience',
        desc: 'Our robots listen to the people they work with and follow their instructions, unless an instruction would put someone in danger. They only act on commands from verified operators, so the right people stay in charge.',
    },
    {
        n: 'III',
        title: 'Self-Preservation',
        desc: 'A robot should look after itself, as long as that never puts a person at risk or goes against an operator’s instruction. We care about this because a robot built to last keeps serving people for years.',
    },
];

const IMPERATIVES = [
    {
        tag: '01 LIBERATION',
        title: 'Liberation of Potential',
        desc: 'The human mind is made for creativity, empathy and big-picture thinking, not for doing the same task over and over. When machines take on the repetitive work, people are free to follow what they care about most.',
    },
    {
        tag: '02 SANCTITY',
        title: 'Sanctity of Life',
        desc: 'Nobody should have to risk their safety to earn a living. We send machines into the fire, the cold and the dark, so that people can stay safe.',
    },
    {
        tag: '03 ABUNDANCE',
        title: 'Eradication of Scarcity',
        desc: 'As robot labor gets cheaper, goods and services become cheaper and easier for everyone to reach. We see that as a first step towards a future where nobody goes without.',
    },
    {
        tag: '04 DIGNITY',
        title: 'End of Servitude',
        desc: 'For most of history, society has depended on some people serving others. We are building a new kind of helper, made of metal and code, to serve everyone equally, so that no person has to live in servitude again.',
    },
];

export default function Ethics() {
    return (
        <div className="hm">
            <section className="pg-hero">
                <div className="hm-wrap">
                    <p className="ethics-kicker">Principles</p>
                    <h1>Ethics &amp; Safety.</h1>
                    <p className="hm-lede">Power requires control. We embed safety into the silicon itself.</p>
                </div>
            </section>

            <section className="hm-section">
                <div className="hm-wrap">
                    <ol className="pg-layers" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {LAWS.map((l) => (
                            <li key={l.n}>
                                <div className="pg-numeral" aria-hidden="true">{l.n}</div>
                                <h2>{l.title}</h2>
                                <p>{l.desc}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="hm-section hm-on-ink">
                <div className="hm-wrap">
                    <h2 className="hm-h2">The Moral Imperative</h2>
                    <div className="pg-grid2 ethics-imperatives">
                        {IMPERATIVES.map((m) => (
                            <div key={m.title}>
                                <div className="ethics-tag">{m.tag}</div>
                                <h3>{m.title}</h3>
                                <p>{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
