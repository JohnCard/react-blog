import React from 'react';
import { Testimony } from './Testimony';
import cliente1 from '../../img/cliente1.svg'
import cliente2 from '../../img/cliente2.svg'
import cliente3 from '../../img/cliente3.svg'

export const Testimonies = ({ title, subtitle }) => {
    return (
        <>
            <section>
                <h2 className="text-center my-4">{title}</h2>
                <p className="text-center my-4">{subtitle}</p>
                <div
                    id="carouselExample"
                    className="carousel slide carousel-dark mx-auto my-5"
                >
                    <div className="carousel-inner">
                        <Testimony title='Juan Carlos' subtitle='Web develop project manager' img={cliente1} className='carousel-item active' description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, placeat possimus ab ipsum vitae laboriosam! ab ipsum vitae laboriosam! ab ipsum vitae laboriosam! ab ipsum vitae laboriosam!' />
                        <Testimony title='Queta flores' subtitle='Backend django developer' img={cliente2} className='carousel-item' description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, placeat possimus ab ipsum vitae laboriosam! ab ipsum vitae laboriosam! ab ipsum vitae laboriosam! ab ipsum vitae laboriosam!' />
                        <Testimony title='Rodriguez Fernandez' subtitle='Frontend react developer' img={cliente3} className='carousel-item' description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, placeat possimus ab ipsum vitae laboriosam! ab ipsum vitae laboriosam! ab ipsum vitae laboriosam! ab ipsum vitae laboriosam!' />
                    </div>
                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#carouselExample"
                        data-bs-slide="prev"
                    >
                        <span
                            className="carousel-control-prev-icon"
                            aria-hidden="true"
                        ></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#carouselExample"
                        data-bs-slide="next"
                    >
                        <span
                            className="carousel-control-next-icon"
                            aria-hidden="true"
                        ></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </section>
        </>
    );
};
