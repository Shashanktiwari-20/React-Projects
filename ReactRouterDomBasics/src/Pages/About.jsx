import React from 'react'
import {
  User,
  GraduationCap,
  MapPin,
  Code2,
  Brain,
  Target,
  Snowflake,
  Sparkles,
} from 'lucide-react'

const About = () => {

  const details = [
    {
      icon: <User size={22} />,
      title: 'Who I Am',
      description:
        'I am Shashank Kumar Tiwari, a passionate developer who enjoys learning, building and constantly improving.',
    },
    {
      icon: <GraduationCap size={22} />,
      title: 'Education',
      description:
        'B.Tech graduate in Artificial Intelligence and Machine Learning with a strong interest in web development and technology.',
    },
    {
      icon: <MapPin size={22} />,
      title: 'Based In',
      description:
        'Bhopal, Madhya Pradesh, India.',
    },
  ]

  return (
    <main className='relative min-h-[90vh] overflow-hidden bg-[#020617] px-5 py-16 md:px-10 lg:px-20'>

      {/* Background */}

      <div className='pointer-events-none absolute left-1/2 top-0 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[130px]' />

      <Snowflake
        size={30}
        className='absolute right-[8%] top-[15%] text-sky-300/10'
      />

      <Snowflake
        size={20}
        className='absolute left-[8%] bottom-[20%] text-sky-300/10'
      />

      <div className='relative mx-auto max-w-7xl'>

        {/* Header */}

        <div className='mb-14 text-center'>

          <div className='mb-4 flex justify-center'>
            <Snowflake
              size={30}
              className='text-sky-300'
            />
          </div>

          <p className='mb-3 text-sm uppercase tracking-[0.3em] text-sky-300'>
            Get To Know Me
          </p>

          <h1 className='text-4xl font-bold md:text-6xl'>
            About{' '}
            <span className='bg-gradient-to-r from-sky-200 to-cyan-400 bg-clip-text text-transparent'>
              Me
            </span>
          </h1>

          <p className='mx-auto mt-5 max-w-2xl leading-7 text-slate-500'>
            More than just a developer — I am someone driven by curiosity,
            creativity and the desire to keep becoming better.
          </p>

        </div>

        {/* Content */}

        <div className='grid gap-8 lg:grid-cols-2'>

          {/* Main About */}

          <div className='rounded-3xl border border-sky-200/10 bg-white/[0.03] p-7 backdrop-blur-md md:p-10'>

            <div className='mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-300'>
              <Brain size={28} />
            </div>

            <h2 className='text-3xl font-bold'>
              A little about{' '}
              <span className='text-sky-300'>
                Shashank.
              </span>
            </h2>

            <div className='mt-6 space-y-5 leading-8 text-slate-400'>

              <p>
                I am passionate about technology and software development. I
                enjoy turning ideas into functional and visually appealing
                digital experiences.
              </p>

              <p>
                My current focus is on becoming a strong full-stack developer.
                I enjoy working with JavaScript, React, modern frontend
                technologies and backend development.
              </p>

              <p>
                Apart from coding, I believe in continuous learning. Whether
                it's improving my problem-solving skills, learning a new
                technology or building another project, I enjoy the process of
                growth.
              </p>

            </div>

            <div className='mt-8 flex items-center gap-3 text-sky-300'>

              <Target size={20} />

              <span className='font-semibold'>
                Goal: Build. Learn. Improve. Repeat.
              </span>

            </div>

          </div>

          {/* Detail Cards */}

          <div className='grid gap-5'>

            {details.map((detail) => (
              <div
                key={detail.title}
                className='group rounded-2xl border border-sky-200/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-sky-300/[0.03]'
              >

                <div className='flex gap-5'>

                  <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-300/10 text-sky-300'>
                    {detail.icon}
                  </div>

                  <div>

                    <h3 className='text-xl font-semibold text-white'>
                      {detail.title}
                    </h3>

                    <p className='mt-2 leading-7 text-slate-500'>
                      {detail.description}
                    </p>

                  </div>

                </div>

              </div>
            ))}

            {/* What Drives Me */}

            <div className='rounded-2xl border border-sky-300/20 bg-sky-300/[0.03] p-6'>

              <div className='flex gap-5'>

                <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-300 text-slate-950'>
                  <Code2 size={22} />
                </div>

                <div>

                  <h3 className='text-xl font-semibold'>
                    What drives me?
                  </h3>

                  <p className='mt-2 leading-7 text-slate-400'>
                    The excitement of solving problems and seeing an idea come
                    alive through code.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Quote */}

        <div className='mt-12 flex items-center justify-center gap-3 text-slate-500'>

          <Sparkles
            size={18}
            className='text-sky-300'
          />

          <span>
            Every version of me is still under construction.
          </span>

          <Snowflake
            size={18}
            className='text-sky-300'
          />

        </div>

      </div>

    </main>
  )
}

export default About