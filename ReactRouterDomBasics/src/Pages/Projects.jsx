import React from 'react'
import {
  ExternalLink,
  Code2,
  FolderGit2,
  Snowflake,
  Sparkles,
} from 'lucide-react'

const Projects = () => {

  const projects = [
    {
      title: 'Employee Management System',
      description:
        'A modern frontend application for managing employee information. The project uses React and Local Storage to simulate data persistence and management.',
      technologies: [
        'React JS',
        'Tailwind CSS',
        'Local Storage',
      ],
      type: 'Frontend Project',
    },

    {
      title: 'Health Monitoring System',
      description:
        'A health-focused application designed around user inputs such as age, height, weight, lifestyle and sleep to provide useful health-related insights.',
      technologies: [
        'React',
        'JavaScript',
        'UI/UX',
      ],
      type: 'Major Project',
    },

    {
      title: 'Tower of Hanoi',
      description:
        'A Java implementation of the classic Tower of Hanoi problem, focusing on recursion, logical thinking and problem-solving.',
      technologies: [
        'Java',
        'DSA',
        'Recursion',
      ],
      type: 'Programming Project',
    },

    {
      title: 'Colony Mart',
      description:
        'A frontend-based web project focused on building an interactive and visually appealing shopping experience.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
      ],
      type: 'Frontend Project',
    },

    {
      title: 'Online Uniform',
      description:
        'A web-based project created to explore product presentation, user interface design and frontend development.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
      ],
      type: 'Web Project',
    },

    {
      title: 'More Coming Soon',
      description:
        'This multiverse is constantly expanding. More projects and experiments will be added as I continue my journey as a developer.',
      technologies: [
        'React',
        'Node.js',
        'MERN',
      ],
      type: 'Future Project',
    },
  ]

  return (
    <main className='relative min-h-[90vh] overflow-hidden bg-[#020617] px-5 py-16 md:px-10 lg:px-20'>

      <div className='pointer-events-none absolute left-1/2 top-0 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[130px]' />

      <Snowflake
        size={30}
        className='absolute left-[7%] top-[15%] text-sky-300/10'
      />

      <Snowflake
        size={25}
        className='absolute right-[8%] bottom-[15%] text-sky-300/10'
      />

      <div className='relative mx-auto max-w-7xl'>

        {/* Header */}

        <div className='mb-14 text-center'>

          <Sparkles
            size={28}
            className='mx-auto mb-4 text-sky-300'
          />

          <p className='mb-3 text-sm uppercase tracking-[0.3em] text-sky-300'>
            Things I Have Built
          </p>

          <h1 className='text-4xl font-bold md:text-6xl'>
            My{' '}
            <span className='bg-gradient-to-r from-sky-200 to-cyan-400 bg-clip-text text-transparent'>
              Projects
            </span>
          </h1>

          <p className='mx-auto mt-5 max-w-2xl text-slate-500'>
            A collection of projects where I experimented, learned new
            concepts and turned my ideas into code.
          </p>

        </div>

        {/* Projects */}

        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>

          {projects.map((project, index) => (

            <div
              key={project.title}
              className='group relative overflow-hidden rounded-3xl border border-sky-200/10 bg-white/[0.03] p-7 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-sky-300/40'
            >

              {/* Glow */}

              <div className='absolute right-0 top-0 h-32 w-32 rounded-full bg-sky-400/5 blur-3xl transition group-hover:bg-sky-400/10' />

              <div className='relative'>

                {/* Top */}

                <div className='flex items-start justify-between'>

                  <div className='flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-300'>
                    <FolderGit2 size={27} />
                  </div>

                  <span className='font-mono text-sm text-slate-600'>
                    0{index + 1}
                  </span>

                </div>

                {/* Type */}

                <p className='mt-6 text-xs font-medium uppercase tracking-widest text-sky-300'>
                  {project.type}
                </p>

                {/* Title */}

                <h2 className='mt-2 text-2xl font-bold text-slate-100'>
                  {project.title}
                </h2>

                {/* Description */}

                <p className='mt-4 leading-7 text-slate-500'>
                  {project.description}
                </p>

                {/* Technologies */}

                <div className='mt-6 flex flex-wrap gap-2'>

                  {project.technologies.map((technology) => (

                    <span
                      key={technology}
                      className='rounded-lg border border-sky-200/10 bg-[#020617] px-3 py-2 text-xs text-slate-400'
                    >
                      {technology}
                    </span>

                  ))}

                </div>

                {/* Button */}

                <button className='mt-7 flex items-center gap-2 text-sm font-semibold text-slate-200 transition hover:text-sky-300'>

                  View Details

                  <ExternalLink size={16} />

                </button>

              </div>

            </div>

          ))}

        </div>

        {/* Footer */}

        <div className='mt-12 flex items-center justify-center gap-3 text-slate-500'>

          <Code2
            size={20}
            className='text-sky-300'
          />

          <p>
            The journey has only just begun.
          </p>

          <Snowflake
            size={18}
            className='text-sky-300'
          />

        </div>

      </div>

    </main>
  )
}

export default Projects