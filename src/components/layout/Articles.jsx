import React from 'react';

export const Articles = ({ title, subtitle, items }) => {
    return (
        <section className='articles-section'>
            <h2 className="text-center my-5">{title}</h2>
            <div className="card mx-auto">
                <div className="card-header fw-bold">{subtitle}</div>
                <ul className="list-group list-group-flush">
                    {items.map((item, index) => (
                        <li className="list-group-item" key={index}>
                            <a
                                href="https://github.com/JohnCard?tab=repositories"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
