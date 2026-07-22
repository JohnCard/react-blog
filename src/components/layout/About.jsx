import React from 'react';

export const About = ({title, paragraph}) => {
    return <>
    <section className="bg-1b1b32">
      <div className="about-me text-center text-light mx-auto">
        <h2 className="mb-3">{title}</h2>
        <p>{paragraph}</p>
      </div>
    </section>
    </>
};
