import { Play, Users } from "lucide-react"

export default function HeroSection() {
  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden rounded-lg">
      <img src="../../public/Header_image.jpg" alt="Featured Movie" className="w-full h-full object-cover" />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>

      {/* Content positioned at center-left */}
      <div className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-12">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
            LEAGUE OF
            <br />
            LEGENDS
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
            Experience epic battles, stunning visuals, and immersive storytelling. Watch with friends and dive into
            legendary adventures.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center gap-3 px-8 py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition transform hover:scale-105 text-lg">
              <Play size={24} fill="white" />
              Play Now
            </button>

            <button className="flex items-center justify-center gap-3 px-8 py-3 bg-white/10 backdrop-blur-md text-white rounded-lg font-bold hover:bg-white/20 transition border border-white/20">
              <Users size={24} />
              Watch with Friends
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
