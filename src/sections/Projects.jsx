import {myProjects} from "../constants"
import Project from "../components/Project"

const Projects = () => {
  return (
    <section id="project" className='relative mt-20 mb-20 c-space scroll-mt-10'>
      <h2 className="text-heading">My Projects</h2>
      <div className="w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px]"></div>
      {myProjects.map((project) => (
        <Project key={project.id} {...project}/>
      ))}
    </section>
  )
}

export default Projects
