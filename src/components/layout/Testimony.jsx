import React from 'react';

export const Testimony = ({ className, title, description, subtitle, img }) => {
    return (
        <>
            <div className={className}>
                <div className="container">
                    <div className="text-center w-75 mx-auto justify-content-between d-flex flex-column align-items-center">
                        <img src={img} alt="customer" />
                        <p className="mx-3 rem-1_2 mt-3">
                            {description}
                        </p>
                        <h4 className="fw-bold">{title}</h4>
                        <p className="text-secondary fw-bold">
                            {subtitle}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};
