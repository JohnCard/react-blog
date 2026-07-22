import React from 'react';

export const Contact = ({ title, subtitle, buttonTitle }) => {
    return (
        <section className="bg-1b1b32">
            <div className="rectangle bg-primary w-75 d-flex mx-auto py-4">
                <div className="row text-light w-100 px-3 text-center align-items-center">
                    <div className="col-md-4">
                        <h3>{title}</h3>
                    </div>
                    <div className="col-md-4">
                        <p className="fs-20">{subtitle}</p>
                    </div>
                    <div className="col-md-4">
                        <button
                            type="button"
                            className="btn btn-primary fw-bold"
                        >
                            {buttonTitle}{' '}
                            <i className="bi bi-envelope-at fs-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
