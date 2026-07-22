import React from 'react';

export const Project = ({ img }) => {
    return (
        <>
            <div className="col-md-4 mb-3">
                <div className="project">
                    <img src={img} alt="project" />
                    <div className="overload text-center">
                        <h5 className="fw-bold">Project</h5>
                        <div className="icons-container">
                            <a
                                href="https://github.com/?locale=es-419"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="me-3"
                            >
                                <i className="bi bi-github"></i>
                            </a>
                            <a
                                href="https://github.com/?locale=es-419"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className="bi bi-laptop"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
