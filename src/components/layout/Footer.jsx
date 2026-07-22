import React from 'react';
import icono__blanco from '../../img/icono-blanco.svg';

export const Footer = () => {
    return (
        <>
            <footer className="bg-1b1b32 align-items-center d-flex px-4">
                <div className="container">
                    <div className="justify-content-center d-flex">
                        <div className="text-light footer-inner justify-content-between flex-column d-flex text-center">
                            <img
                                src={icono__blanco}
                                alt="white-icon"
                                width="60"
                                className="mx-auto"
                            />
                            <p className="my-4">
                                Aprendo y creo todos los días Lets create a
                                project together
                            </p>
                            <div className="icons-container mb-5">
                                <div className="d-flex gap-4 flex-wrap justify-content-center">
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-instagram"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-linkedin"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-facebook"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-envelope-at"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-envelope"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-twitter"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-github"></i>
                                    </a>
                                    <a
                                        href="https://github.com/JohnCard?tab=repositories"
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="text-white mt-3"
                                    >
                                        <i className="bi bi-youtube"></i>
                                    </a>
                                </div>
                            </div>
                            <p className="text-secondary">
                                Creado por Jane Doe (2026) &#169;
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
