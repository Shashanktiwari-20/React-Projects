import React from 'react'
import {
  BookOpen,
  PenLine,
  Dumbbell,
  Camera,
  Brain,
  Trophy,
  Heart,
  Snowflake,
} from 'lucide-react'

const Others = () => {

  const interests = [
    {
      icon: <BookOpen size={28} />,
      title: 'Reading',
      description:
        'Exploring stories, ideas, philosophy and perspectives through books.',
    },

    {
      icon: <PenLine size={28} />,
      title: 'Writing',
      description:
        'Expressing thoughts, emotions and ideas through words and poetry.',
    },

    {
      icon: <Dumbbell size={28} />,
      title: 'Fitness',
      description:
        'Building discipline, strength and constantly working toward a better version of myself.',
    },

    {
      icon: <Camera size={28} />,
      title: 'Content Creation',
      description:
        'Creating and sharing thoughts, ideas and meaningful content.',
    },

    {
      icon: <Brain size={28} />,
      title: 'Learning',
      description:
        'Always curious about technology, programming and new things to explore.',
    },

    {
      icon: <Trophy size={28} />,
      title: 'Sports',
      description:
        'A competitive spirit and appreciation for physical activity and teamwork.',
    },
  ]

  return (
    <main className='relative min-h-[90vh] overflow-hidden bg-[#020617] px-5 py-16 md:px-10 lg:px-20'>

      {/* Background */}

      <div className='pointer-events-none absolute left-1/2 top-0 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[130px]' />

      <Snowflake
        size={30}
        className='absolute left-[7%] top-[15%] text-sky-300/10'
      />

      <Snowflake
        size={25}
        className='absolute right-[8%] bottom-[20%] text-sky-300/10'
      />

      <div className='relative mx-auto max-w-7xl'>

        {/* Header */}

        <div className='mb-14 text-center'>

          <Snowflake
            size={32}
            className='mx-auto mb-4 text-sky-300'
          />

          <p className='mb-3 text-sm uppercase tracking-[0.3em] text-sky-300'>
            Beyond The Code
          </p>

          <h1 className='text-4xl font-bold md:text-6xl'>
            The Other Side of{' '}
            <span className='bg-gradient-to-r from-sky-200 to-cyan-400 bg-clip-text text-transparent'>
              Me
            </span>
          </h1>

          <p className='mx-auto mt-5 max-w-2xl text-slate-500'>
            Coding is a big part of who I am, but there is a lot more to my
            universe.
          </p>

        </div>

        {/* Interests */}

        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>

          {interests.map((interest) => (

            <div
              key={interest.title}
              className='group rounded-3xl border border-sky-200/10 bg-white/[0.03] p-7 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-sky-300/40 hover:bg-sky-300/[0.03]'
            >

              <div className='flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-300 transition duration-300 group-hover:border-sky-300 group-hover:bg-sky-300 group-hover:text-slate-950'>
                {interest.icon}
              </div>

              <h2 className='mt-6 text-2xl font-bold'>
                {interest.title}
              </h2>

              <p className='mt-3 leading-7 text-slate-500'>
                {interest.description}
              </p>

            </div>

          ))}

        </div>

        {/* Quote */}

        <div className='relative mt-16 overflow-hidden rounded-3xl border border-sky-300/20 bg-sky-300/[0.03] px-6 py-12 text-center md:px-12'>

          <div className='absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 bg-sky-400/10 blur-[100px]' />

          <div className='relative'>

            <Snowflake
              size={34}
              className='mx-auto mb-5 text-sky-300'
            />

            <h2 className='mx-auto max-w-3xl text-2xl font-semibold leading-relaxed text-white md:text-3xl'>
              "There is more than one version of me —
              and every day, I am building a better one."
            </h2>

            <p className='mt-5 text-sm uppercase tracking-[0.3em] text-sky-300'>
              — Shashank
            </p>

          </div>

        </div>

      </div>

    </main>
  )
}

export default Others