import React from 'react'
import {
  Code2,
  Layout,
  Database,
  Brain,
  Terminal,
  Layers,
  Snowflake,
} from 'lucide-react'

const Skills = () => {

  const skillCategories = [
    {
      icon: <Layout size={26} />,
      title: 'Frontend Development',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'React JS',
        'Tailwind CSS',
      ],
    },
    {
      icon: <Database size={26} />,
      title: 'Backend Development',
      skills: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'SQLite',
        'MongoDB',
      ],
    },
    {
      icon: <Code2 size={26} />,
      title: 'Programming Languages',
      skills: [
        'JavaScript',
        'Java',
        'Python',
        'C',
        'SQL',
      ],
    },
    {
      icon: <Brain size={26} />,
      title: 'Problem Solving',
      skills: [
        'DSA',
        'Algorithms',
        'Logical Thinking',
        'Debugging',
      ],
    },
    {
      icon: <Layers size={26} />,
      title: 'Libraries & Tools',
      skills: [
        'Redux',
        'GSAP',
        'Git',
        'VS Code',
        'Postman',
      ],
    },
    {
      icon: <Terminal size={26} />,
      title: 'Currently Learning',
      skills: [
        'MERN Stack',
        'Advanced React',
        'Backend Development',
        'DSA',
      ],
    },
  ]

  return (
    <main className='relative min-h-[90vh] overflow-hidden bg-[#020617] px-5 py-16 md:px-10 lg:px-20'>

      <div className='pointer-events-none absolute left-1/2 top-0 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[130px]' />

      <Snowflake
        size={30}
        className='absolute left-[7%] top-[20%] text-sky-300/10'
      />

      <Snowflake
        size={25}
        className='absolute right-[8%] bottom-[20%] text-sky-300/10'
      />

      <div className='relative mx-auto max-w-7xl'>

        {/* Header */}

        <div className='mb-14 text-center'>

          <Snowflake
            size={30}
            className='mx-auto mb-4 text-sky-300'
          />

          <p className='mb-3 text-sm uppercase tracking-[0.3em] text-sky-300'>
            My Technical Arsenal
          </p>

          <h1 className='text-4xl font-bold md:text-6xl'>
            Skills &{' '}
            <span className='bg-gradient-to-r from-sky-200 to-cyan-400 bg-clip-text text-transparent'>
              Technologies
            </span>
          </h1>

          <p className='mx-auto mt-5 max-w-2xl text-slate-500'>
            Technologies I have worked with, concepts I understand and areas
            where I continue to grow.
          </p>

        </div>

        {/* Skills */}

        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>

          {skillCategories.map((category) => (

            <div
              key={category.title}
              className='group rounded-3xl border border-sky-200/10 bg-white/[0.03] p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-sky-300/40 hover:bg-sky-300/[0.03]'
            >

              <div className='flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-300 transition duration-300 group-hover:border-sky-300/40 group-hover:bg-sky-300 group-hover:text-slate-950'>
                {category.icon}
              </div>

              <h2 className='mt-6 text-2xl font-bold'>
                {category.title}
              </h2>

              <div className='mt-6 flex flex-wrap gap-3'>

                {category.skills.map((skill) => (

                  <span
                    key={skill}
                    className='rounded-full border border-sky-200/10 bg-[#020617] px-4 py-2 text-sm text-slate-400 transition hover:border-sky-300/50 hover:text-sky-300'
                  >
                    {skill}
                  </span>

                ))}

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
            The arsenal keeps expanding.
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

export default Skills