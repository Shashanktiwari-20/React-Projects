import React from 'react'

const Cards = ({ userdata, loading }) => {

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            <div className="aspect-square w-full animate-pulse bg-white/10"></div>
            <div className="space-y-3 p-4">
              <div className="h-3 w-2/3 animate-pulse rounded-full bg-white/10"></div>
              <div className="h-3 w-1/3 animate-pulse rounded-full bg-white/10"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {userdata.map((e) => (
        <article key={e.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10">

          <div className="relative aspect-square w-full overflow-hidden">

            <img src={e.download_url} alt={`Gallery image by ${e.author}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70"></div>

            <div className="absolute inset-0 bg-purple-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

            <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              #{e.id}
            </div>

            <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-sm text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
              ↗
            </div>

          </div>

          <div className="p-4">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold text-white">
                  {e.author}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Photographer
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                ♡
              </div>

            </div>

          </div>

        </article>
      ))}
    </div>
  )
}

export default Cards