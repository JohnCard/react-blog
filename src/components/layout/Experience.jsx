import React from 'react'
import { Square } from './Square';

const experienceArray = [
    {
        title: 'Datagram',
        description:
            'I spent over a yer working as backend developer and building apis with django rest framework to create excel reports, consuming external services like countalink, kommo, inegi, ai requests, pokeapi, marvel, rick and morty, etc',
        badges: ['company', 'student', 'badge', 'medal', 'coin'],
        icon: 'bi bi-building'
    },
    {
        title: 'Student',
        description:
            'I spend my whole time studying, reading different books gallery, looking for new lenguages to continue expanding my technical skills, finding out more frameworks related to python, develop class based views, etc.',
        badges: ['student', 'university', 'paint', 'write', 'read'],
        icon: 'bi bi-laptop'
    },
    {
        title: 'Backend developer',
        description:
            'I have built enough projects to show about all my experiences as backend and frontend developer, building interfaces with bootstrap, javascript, react and ui and creating backend services with rest framework',
        badges: ['read', 'write', 'pills', 'sleeping', 'run', 'develop'],
        icon: 'bi bi-code'
    },
]

export const Experience = () => {
    return (
        <>
            <section>
                <div className="row m-5">
                    {experienceArray.map((experience, index) => (
                        <Square title={experience.title} description={experience.description} badges={experience.badges} key={index} icon={experience.icon} />
                    ))}
                </div>
            </section>
        </>
    );
};
