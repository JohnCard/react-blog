import React from 'react';
import { Nav } from './components/layout/Nav';
import { Hero } from './components/layout/Hero';
import { About } from './components/layout/About';
import { Experience } from './components/layout/Experience';
import { Projects } from './components/layout/Projects';
import { Testimonies } from './components/layout/Testimonies';
import { Articles } from './components/layout/Articles';
import { Contact } from './components/layout/Contact';
import { Footer } from './components/layout/Footer';

export const App = () => {
    return (
        <>
            <Nav titulo="hola mundo" subtitulo="prueba subtitulo" />
            <Hero
                mainTitle="Juan Carlos"
                paragraph="A little description about what i do and my job"
            />
            <About
                title="Meet Juan Carlos"
                paragraph="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam
                eligendi placeat ipsa fugiat nesciunt inventore est nam aliquid optio
                totam, odio exercitationem numquam at ut error dicta nulla cumque
                beatae omnis! At sit mollitia reiciendis maxime, vel accusantium
                quisquam velit eum laudantium blanditiis. Beatae, sunt? Odio odit amet
                cum facilis. Harum, amet porro consectetur accusantium magni ipsam
                obcaecati. Ab ad at aliquam expedita sit, earum in officiis
                reprehenderit ratione"
            />
            <Experience />
            <Projects
                title="Projects"
                subtitle="Some of my best projects ever made"
            />
            <Testimonies title="Testimonies" subtitle="Customers" />
            <Articles
                title="Articles"
                subtitle="Most recent articles"
                items={[
                    'First item',
                    'Second item',
                    'Third item',
                    'Fourth item',
                    'Fifth item',
                ]}
            />
            <Contact
                title="Lets talk"
                subtitle="Lets create a new project together"
                buttonTitle="Contact"
            />
            <Footer />
        </>
    );
};
