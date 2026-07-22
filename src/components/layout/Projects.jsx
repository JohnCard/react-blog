import React from 'react'
import project1 from '../../img/proyecto1.png'
import project2 from '../../img/proyecto2.png'
import project3 from '../../img/proyecto3.png'
import project4 from '../../img/proyecto4.png'
import project5 from '../../img/proyecto5.png'
import project6 from '../../img/proyecto6.png'
import { Project } from './Project'

export const Projects = ({title, subtitle}) => {
  return (
    <>
    <section>
      <div className="projects-section">
        <h2 className="text-center">{title}</h2>
        <h3 className="text-center rem-1_2">{subtitle}</h3>
        <div className="projects-container">
          <div className="row">
            <Project img={project1} />
            <Project img={project2} />
            <Project img={project3} />
            <Project img={project4} />
            <Project img={project5} />
            <Project img={project6} />
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
