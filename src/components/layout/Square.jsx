import React from 'react';

export const Square = ({ title, description, badges, icon }) => {
    return (
        <>
            <div className="col-md-4 px-0">
                <div className="square-border text-center p-4 d-flex flex-column align-items-center justify-content-between">
                    <i className={icon}></i>
                    <h3 className="fw-bold mt-3">{title}</h3>
                    <p>{description}</p>
                    <div className="d-flex w-100 justify-content-evenly flex-wrap">
                        {badges.map((badge, index) => (
                            <span
                                className="m-1 badge text-bg-primary"
                                key={index}
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};
