import React from 'react'
import desarrolladorEjemplo from '../../img/desarrollador__ejemplo.svg'
import heroInferior from '../../img/hero__inferior.svg'

export const Hero = ({ mainTitle, paragraph }) => {
    return (
        <>
            <section>
                <div className="hero mx-auto">
                    <img
                        src={desarrolladorEjemplo}
                        alt="developer"
                        className="dev-image mt-5 mb-3 mx-auto d-block"
                    />
                    <h1 className="text-center">{mainTitle}</h1>
                    <p className="text-center px-3">{paragraph}</p>
                    <img src={heroInferior} alt="hero-image" className="w-100" />
                </div>
            </section>
        </>
    );
};
