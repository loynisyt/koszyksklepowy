import { Zap, Target, Activity, Flame } from 'lucide-react'

export function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      {/* Hero Section */}
      <div className="relative text-center py-20 mb-16 overflow-hidden rounded-3xl border border-primary/20 bg-[#0a0a0a]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-primary/10 blur-[120px] -z-10 rounded-full animate-pulse" />
        
        <img src="favicon.png" alt="Monster Logo" className="h-32 w-64 object-contain mx-auto mb-6 drop-shadow-[0_0_20px_rgba(144,197,63,0.8)] animate-bounce" style={{ animationDuration: '3s' }} />
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-md">
          About <span className="text-primary drop-shadow-[0_0_10px_rgba(144,197,63,0.6)]">The Army</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium tracking-wide uppercase">
          We don't just sell drinks. We fuel a lifestyle of those who push boundaries and defy limits.
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {/* Feature 1 */}
        <div className="group bg-[#111] border border-border/50 hover:border-primary/50 transition-all duration-500 rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(144,197,63,0.15)] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-all" />
          <Flame className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
          <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-3">Pure Energy</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Formulated for extreme performance. When you need that extra push to break your records, our gear delivers unmatched intensity.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="group bg-[#111] border border-border/50 hover:border-primary/50 transition-all duration-500 rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(144,197,63,0.15)] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-all" />
          <Target className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
          <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-3">Laser Focus</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            No jitters, no crash. Just clean, sustained focus that keeps you locked in on your targets until the mission is accomplished.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="group bg-[#111] border border-border/50 hover:border-primary/50 transition-all duration-500 rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(144,197,63,0.15)] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-all" />
          <Activity className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
          <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-3">Relentless Drive</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            We sponsor athletes, musicians, and creators who embody the aggressive, unrelenting drive to be the absolute best.
          </p>
        </div>
      </div>

      {/* Origin Story */}
      <div className="flex flex-col lg:flex-row items-center gap-12 bg-[#0a0a0a] border border-border/50 rounded-3xl p-8 lg:p-12">
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white border-l-4 border-primary pl-4">
            Our <span className="text-primary drop-shadow-[0_0_10px_rgba(144,197,63,0.5)]">Origin</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Born in the labs to satisfy the most demanding athletes on the planet. We crafted a unique blend that tears through fatigue and redefines what's possible. 
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Whether you're shredding the slopes, tearing up the track, or grinding out late-night code, we provide the spark. Welcome to the army. Unleash the beast.
          </p>
        </div>
        <div className="flex-1 w-full relative">
          {/* Abstract geometric shape replacing an image */}
          <div className="aspect-square max-w-md mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-black rounded-3xl transform rotate-6 group-hover:rotate-12 transition-transform duration-700 blur-sm border border-primary/20" />
            <div className="absolute inset-0 bg-[#111] rounded-3xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center border border-border">
              <img src="favicon.png" alt="Monster Logo" className="h-48 w-48 object-contain drop-shadow-[0_0_30px_rgba(144,197,63,0.8)] opacity-80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}