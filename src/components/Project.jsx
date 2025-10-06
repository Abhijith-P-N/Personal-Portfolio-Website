import React from 'react'


const Project = () => {
    const projects=[
        {
            id:1,title:"first project", description:"This is my first project"
        },
        {
            id:2,title:"second project", description:"This is my second project"
        }
    ]
  return (
    <div>
        <h3>Projects</h3>
        {projects.map((project)=>(
            <div key={project.id}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
            </div>
        ))}
      
    </div>
  )
}

export default Project
