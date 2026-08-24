import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Code2,
  Sparkles,
  Snowflake,
  Terminal,
  ChevronDown,
} from 'lucide-react'

const Home = () => {
  return (
    <main className='relative min-h-[90vh] overflow-hidden bg-[#020617]'>

      {/* Background Glows */}

      <div className='pointer-events-none absolute left-1/2 top-[-250px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[160px]' />

      <div className='pointer-events-none absolute bottom-[-150px] left-[-150px] h-[450px] w-[450px] rounded-full bg-blue-700/10 blur-[140px]' />

      <div className='pointer-events-none absolute right-[-150px] top-[35%] h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[140px]' />

      {/* Decorative Snowflakes */}

      <Snowflake
        size={24}
        className='absolute left-[8%] top-[20%] text-sky-200/10'
      />

      <Snowflake
        size={18}
        className='absolute left-[18%] top-[65%] text-sky-300/10'
      />

      <Snowflake
        size={28}
        className='absolute right-[12%] top-[22%] text-sky-200/10'
      />

      <Snowflake
        size={18}
        className='absolute right-[28%] bottom-[12%] text-sky-300/10'
      />

      {/* Hero */}

      <section className='relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center gap-16 px-5 py-12 md:px-10 lg:flex-row lg:justify-between lg:gap-10'>

        {/* LEFT SIDE */}

        <div className='z-10 max-w-2xl text-center lg:text-left'>

          {/* Welcome */}

          <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/5 px-5 py-2 text-xs uppercase tracking-[0.25em] text-sky-200 backdrop-blur-md sm:text-sm'>

            <Snowflake size={15} />

            Welcome to the Multiverse of Shashank

          </div>

          {/* Name */}

          <p className='mb-4 text-sm uppercase tracking-[0.35em] text-slate-500'>
            Enter the universe
          </p>

          <h1 className='text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl'>

            <span className='block text-slate-100'>
              SHASHANK :
            </span>

            <span className='mt-3 block bg-gradient-to-r from-sky-100 via-cyan-300 to-blue-500 bg-clip-text text-transparent'>
              THE WINTER LORD
            </span>

          </h1>

          {/* Subtitle */}

          <div className='mt-7 flex items-center justify-center gap-3 lg:justify-start'>

            <div className='h-[1px] w-10 bg-sky-300/50' />

            <p className='text-sm uppercase tracking-[0.3em] text-slate-400'>
              Developer • Learner • Creator
            </p>

            <div className='h-[1px] w-10 bg-sky-300/50' />

          </div>

          {/* Description */}

          <p className='mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg'>
            Welcome to the Multiverse of Shashank — a place where technology,
            creativity, curiosity and imagination come together.
            Explore my skills, projects, interests and the different
            dimensions that make me who I am.
          </p>

          {/* Buttons */}

          <div className='mt-9 flex flex-wrap justify-center gap-4 lg:justify-start'>

            <Link
              to='/projects'
              className='group flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-300 to-cyan-400 px-6 py-3.5 font-bold text-slate-950 shadow-lg shadow-sky-500/10 transition duration-300 hover:-translate-y-1 hover:shadow-sky-400/30'
            >
              Explore My Universe

              <ArrowRight
                size={18}
                className='transition duration-300 group-hover:translate-x-1'
              />
            </Link>

            <Link
              to='/about'
              className='flex items-center gap-2 rounded-xl border border-sky-200/20 bg-white/[0.03] px-6 py-3.5 font-semibold text-slate-200 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-300/50 hover:text-sky-200'
            >
              Discover Shashank
            </Link>

          </div>

          {/* Stats */}

          <div className='mt-12 flex justify-center gap-7 lg:justify-start'>

            <div>
              <h3 className='text-2xl font-bold text-sky-200'>
                MERN
              </h3>

              <p className='mt-1 text-xs uppercase tracking-wider text-slate-500'>
                Development
              </p>
            </div>

            <div className='h-10 w-[1px] bg-slate-700' />

            <div>
              <h3 className='text-2xl font-bold text-sky-200'>
                React
              </h3>

              <p className='mt-1 text-xs uppercase tracking-wider text-slate-500'>
                Frontend
              </p>
            </div>

            <div className='h-10 w-[1px] bg-slate-700' />

            <div>
              <h3 className='text-2xl font-bold text-sky-200'>
                DSA
              </h3>

              <p className='mt-1 text-xs uppercase tracking-wider text-slate-500'>
                Problem Solving
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className='relative flex items-center justify-center'>

          {/* Outer Ring */}

          <div className='absolute h-[300px] w-[300px] rounded-full border border-sky-300/10 shadow-[0_0_100px_rgba(56,189,248,0.08)] sm:h-[430px] sm:w-[430px]' />

          {/* Inner Ring */}

          <div className='absolute h-[270px] w-[270px] rounded-full border border-sky-200/10 sm:h-[370px] sm:w-[370px]' />

          {/* Image Glow */}

          <div className='absolute h-[280px] w-[280px] rounded-full bg-sky-400/10 blur-[80px] sm:h-[350px] sm:w-[350px]' />

          {/* Image */}

          <div className='relative z-10 h-[280px] w-[280px] overflow-hidden rounded-[2rem] border border-sky-200/20 bg-slate-900/60 p-2 shadow-2xl shadow-sky-500/10 backdrop-blur-md sm:h-[360px] sm:w-[360px]'>

            <img
              className='h-full w-full rounded-[1.5rem] object-cover'
              src='https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/4a11fb83-cfa5-4e80-a2e2-6012696bcdd4/dgo5jg9-6b79a30f-a1af-4aff-a6ac-78413e7af654.jpg/v1/fill/w_894,h_894,q_70,strp/lord_winter_by_9tailkami_dgo5jg9-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzRhMTFmYjgzLWNmYTUtNGU4MC1hMmUyLTYwMTI2OTZiY2RkNFwvZGdvNWpnOS02Yjc5YTMwZi1hMWFmLTRhZmYtYTZhYy03ODQxM2U3YWY2NTQuanBnIiwiaGVpZ2h0IjoiPD05MDAiLCJ3aWR0aCI6Ijw9OTAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLndhdGVybWFyayJdLCJ3bWsiOnsicGF0aCI6Ilwvd21cLzRhMTFmYjgzLWNmYTUtNGU4MC1hMmUyLTYwMTI2OTZiY2RkNFwvOXRhaWxrYW1pLTQucG5nIiwib3BhY2l0eSI6OTUsInByb3BvcnRpb25zIjowLjQ1LCJncmF2aXR5IjoiY2VudGVyIn19.9XYGQesoiMmbLYKbjFUs2HjYugkJjIkaVeQ6pUuDjeE'
              alt='Shashank - The Winter Lord'
            />

          </div>

          {/* Bottom Label */}

          <div className='absolute -bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-xl border border-sky-200/20 bg-slate-950/90 px-5 py-3 shadow-xl shadow-sky-500/10 backdrop-blur-xl'>

            <Snowflake
              size={18}
              className='text-sky-300'
            />

            <span className='text-sm font-semibold text-slate-200'>
              Shashank : The Winter Lord
            </span>

          </div>

          {/* Code Badge */}

          <div className='absolute -left-8 top-10 z-20 hidden items-center gap-2 rounded-xl border border-sky-200/10 bg-slate-950/90 px-4 py-3 backdrop-blur-xl sm:flex'>

            <Terminal
              size={17}
              className='text-sky-300'
            />

            <span className='text-xs text-slate-400'>
              Building...
            </span>

          </div>

          {/* Floating Snowflake */}

          <div className='absolute -right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/20 bg-slate-950/90 text-sky-300 backdrop-blur-xl'>

            <Snowflake size={21} />

          </div>

        </div>

      </section>

      {/* Scroll Indicator */}

      <div className='absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-600 md:flex'>

        <span className='text-[10px] uppercase tracking-[0.35em]'>
          Explore the multiverse
        </span>

        <ChevronDown
          size={18}
          className='animate-bounce text-sky-300/50'
        />

      </div>

    </main>
  )
}

export default Home