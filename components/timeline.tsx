'use client'
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';

function AnimatedImage({ src, alt, imageClassName }: { src: string, alt: string, imageClassName?: string }) {
  return (
    <motion.div
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="w-full h-full relative"
    >
      <motion.div
        initial={{ scale: 1.2, x: -20 }}
        whileInView={{ scale: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="w-full h-full relative"
      >
        <Image src={src} alt={alt} fill className={`object-cover ${imageClassName || ''}`} />
      </motion.div>
    </motion.div>
  )
}

function FlyingBug({ progress }: { progress: any }) {
  const x = useTransform(progress, [0, 1], ["10vw", "90vw"]);
  const opacity = useTransform(progress, [0, 0.02, 0.04, 0.96, 0.98, 1], [0, 0, 1, 1, 0, 0]);
  
  return (
    <motion.div
      className="absolute z-50 pointer-events-none"
      style={{
        top: '50%',
        x,
        y: '-50%',
        opacity
      }}
    >
      <motion.div
        animate={{
          y: [-20, 20, -20],
          rotate: [-5, 5, -5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="relative w-16 h-8 bg-white rounded-full border-[1.5px] border-black shadow-sm flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <div className="w-2 h-2 bg-black rounded-full"></div>
          <div className="absolute -top-3 -left-1 w-6 h-4 border-[1.5px] border-black rounded-full origin-bottom-right animate-flap-left bg-white/80 backdrop-blur-sm"></div>
          <div className="absolute -top-3 -right-1 w-6 h-4 border-[1.5px] border-black rounded-full origin-bottom-left animate-flap-right bg-white/80 backdrop-blur-sm"></div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function IntroSection() {
  return (
    <div className="h-full w-[100vw] shrink-0 bg-[#0a0a0a] text-[#F2E900] flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 mix-blend-screen" style={{ backgroundImage: 'url("https://picsum.photos/seed/ascii/1920/1080?grayscale")', backgroundSize: 'cover' }} />
      
      <div className="relative z-10 flex flex-col items-center">
        <h2 className="font-serif italic text-6xl md:text-8xl mb-[-2rem] z-10 text-[#F2E900]">Year in Review</h2>
        <div className="flex items-end gap-8 text-[10rem] md:text-[14rem] font-black leading-[0.8] tracking-tighter">
          <div className="flex flex-col text-right">
            <span>TWENTY</span>
            <span>TWENTY</span>
          </div>
          <span className="relative pb-4 md:pb-8">
            FIVE
            <span className="absolute bottom-8 md:bottom-16 right-[-4rem] md:right-[-6rem] text-lg md:text-2xl font-mono tracking-normal text-white font-normal">[WRAPPED]</span>
          </span>
        </div>
      </div>
      <div className="absolute bottom-12 right-12 text-sm text-right font-mono text-white/70">
        <p className="text-[#F2E900] mb-1">[SCROLL]</p>
        <p>This way</p>
        <p>To see the things we made.</p>
        <div className="w-full h-[1px] bg-[#F2E900] mt-2 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-[#F2E900] rotate-45"></div>
        </div>
      </div>
    </div>
  )
}

interface MonthSectionProps {
  month: string;
  tag: string;
  children: React.ReactNode;
  width?: string;
  bgColor?: string;
  textColor?: string;
}

function MonthSection({ month, tag, children, width = "150vw", bgColor = "transparent", textColor = "#141414" }: MonthSectionProps) {
  return (
    <div className={`h-full shrink-0 flex items-center relative px-12 md:px-24`} style={{ width, backgroundColor: bgColor, color: textColor }}>
      <div className="absolute top-1/2 left-0 w-full h-[40px] -translate-y-1/2 -z-10 opacity-20 wavy-line" />
      
      <div className="flex gap-12 md:gap-24 items-center h-full w-full">
        <div className="flex flex-col gap-4 min-w-[300px] md:min-w-[400px] self-start mt-[15vh] md:mt-[20vh] relative z-10">
          <h2 className="font-serif text-[8rem] md:text-[12rem] tracking-tighter relative leading-none">
            <span className="absolute -top-6 md:-top-8 left-2 text-xs md:text-sm font-mono tracking-widest opacity-50">{tag}</span>
            {month}
          </h2>
        </div>
        <div className="flex gap-12 md:gap-24 items-center flex-1">
          {children}
        </div>
      </div>
    </div>
  )
}

function OutroSection() {
  return (
    <div className="h-full w-[100vw] shrink-0 bg-[#0a0a0a] text-[#F2E900] flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 mix-blend-screen" style={{ backgroundImage: 'url("https://picsum.photos/seed/ascii2/1920/1080?grayscale")', backgroundSize: 'cover' }} />
      
      <div className="relative z-10 flex flex-col items-center">
        <span className="text-sm font-mono tracking-widest mb-4 text-white/70">[2026]</span>
        <h2 className="font-serif italic text-[8rem] md:text-[14rem] leading-none tracking-tighter">Stay Tuned</h2>
      </div>
    </div>
  )
}

export function Timeline() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Total width: 100 + 300 + 200 + 220 + 350 + 200 + 200 + 250 + 250 + 250 + 200 + 250 + 250 + 100 = 3120vw
  // Scroll distance: -3020vw
  // Percentage: 3020 / 3120 = 0.967948
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-96.79%"]);

  return (
    <section ref={targetRef} className="relative h-[3120vh] bg-[#E4E3E0]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <FlyingBug progress={scrollYProgress} />
        <motion.div style={{ x }} className="flex h-full items-center">
          
          <IntroSection />
          
          <MonthSection month="JANUARY" tag="[US_01_25]" width="300vw">
            <div className="flex flex-col justify-center h-full max-w-md shrink-0">
              <p className="text-[#D4AF37] font-mono text-sm mb-4 flex items-center gap-2">
                Keep scrolling <span className="text-lg">&rarr;</span>
              </p>
              <h3 className="text-5xl md:text-6xl font-medium leading-[1.1] tracking-tight">
                Starting the year with concept work for Netflix
              </h3>
            </div>
            
            <div className="relative w-[280px] md:w-[320px] h-[550px] md:h-[650px] rounded-[2.5rem] overflow-hidden shadow-2xl shrink-0 border-8 border-black/5">
              <AnimatedImage src="https://picsum.photos/seed/netflix1/600/1200" alt="Netflix" />
            </div>
            
            <div className="relative w-[280px] md:w-[320px] h-[550px] md:h-[650px] rounded-[2.5rem] overflow-hidden shadow-2xl shrink-0 border-8 border-black/5 mt-32">
              <AnimatedImage src="https://picsum.photos/seed/netflix2/600/1200" alt="Netflix" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[MOTION] [JAN_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">An exploration of motion design through a precise, technical aesthetic.</h4>
            </div>

            <div className="relative w-[500px] md:w-[600px] h-[500px] md:h-[600px] bg-[#8B93A5] rounded-2xl overflow-hidden shrink-0 shadow-xl">
               <AnimatedImage src="https://picsum.photos/seed/shoe/1000/1000" alt="Shoe" imageClassName="mix-blend-multiply opacity-80" />
               <div className="absolute inset-0 flex items-center justify-center text-white/50 font-mono text-sm">MOTION R&D</div>
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[WEB] [JAN_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">&apos;Salon of the Future&apos; for L&apos;Oreal</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
            </div>

            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] rounded-2xl overflow-hidden shrink-0 shadow-xl">
               <AnimatedImage src="https://picsum.photos/seed/loreal/1600/1100" alt="L'Oreal" />
            </div>
          </MonthSection>

          <MonthSection month="FEBRUARY" tag="[US_02_25]" width="200vw">
             <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [FEB_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Motion experiments by our Design Director Nathan</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[700px] h-[400px] md:h-[500px] bg-[#3A2E2A] rounded-2xl overflow-hidden shrink-0 shadow-xl">
               <AnimatedImage src="https://picsum.photos/seed/flower/1200/800" alt="Flower" imageClassName="opacity-80" />
               <div className="absolute bottom-4 left-4 text-white/50 font-mono text-xs">PETAL PARTICLES</div>
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [FEB_25]</span>
              <h4 className="text-5xl md:text-6xl font-medium leading-[1.1] tracking-tight">Our work for Netflix goes live. Ta-dum!</h4>
            </div>
            
            <div className="relative w-[400px] md:w-[500px] h-[550px] md:h-[700px] shrink-0">
               <AnimatedImage src="https://picsum.photos/seed/netflixlive/1000/1400" alt="Netflix Live" imageClassName="rounded-2xl shadow-2xl" />
            </div>
          </MonthSection>

          <MonthSection month="MARCH" tag="[US_03_25]" width="220vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [MAR_25]</span>
              <h4 className="text-3xl font-medium leading-snug">We redesigned Netflix&apos;s jobs site, helping people find their next starring role.</h4>
              <h2 className="text-[8rem] md:text-[10rem] font-bold text-[#E50914] leading-none mt-12 tracking-tighter uppercase">The Netflix<br/>Dream Team</h2>
            </div>
            
            <div className="relative w-[700px] md:w-[900px] h-[450px] md:h-[600px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-black">
               <AnimatedImage src="https://picsum.photos/seed/netflixjobs/1800/1200" alt="Netflix Jobs" imageClassName="opacity-80" />
            </div>
            
            <div className="relative w-[300px] md:w-[400px] h-[600px] md:h-[800px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-black mt-24">
               <AnimatedImage src="https://picsum.photos/seed/netflixjobs2/800/1600" alt="Netflix Jobs Mobile" imageClassName="opacity-80" />
            </div>
          </MonthSection>

          <MonthSection month="APRIL" tag="[US_04_25]" width="350vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [APR_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Interactive petal experiments.</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] bg-[#E8D8E8] rounded-2xl overflow-hidden shrink-0 shadow-xl">
               <AnimatedImage src="https://picsum.photos/seed/perfume/1600/1100" alt="Perfume" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [APR_25]</span>
              <h4 className="text-3xl md:text-4xl font-medium leading-snug">We launched BlueYard, always a pleasure to work with their amazing team.</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
              <h2 className="text-[8rem] md:text-[12rem] font-bold text-[#2B5BFF] leading-none mt-12 tracking-tighter uppercase">Blue Yard</h2>
            </div>
            
            <div className="relative w-[400px] md:w-[600px] h-[400px] md:h-[600px] shrink-0">
               <AnimatedImage src="https://picsum.photos/seed/blueyard/1200/1200" alt="Blue Yard" imageClassName="rounded-full shadow-2xl" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [APR_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Some cellular experimentation</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
            </div>

            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] rounded-2xl overflow-hidden shrink-0 shadow-xl">
               <AnimatedImage src="https://picsum.photos/seed/cellular/1600/1100" alt="Cellular" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [APR_25]</span>
              <h4 className="text-3xl md:text-4xl font-medium leading-snug">We launched Klook&apos;s interactive quiz which gained 1 million unique visits in the first month!</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
              <h2 className="text-[6rem] md:text-[8rem] font-bold text-[#8A2BE2] leading-none mt-12 tracking-tighter uppercase">Klook The Best You</h2>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0">
               <AnimatedImage src="https://picsum.photos/seed/klook/1600/1100" alt="Klook" imageClassName="rounded-2xl shadow-2xl" />
            </div>
          </MonthSection>

          <MonthSection month="MAY" tag="[US_05_25]" width="200vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[BRAND & DIGITAL] [MAY_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Topology&apos;s site went live.</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[350px] md:h-[500px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/topology/1600/1000" alt="Topology" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [MAY_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Moonlake goes live. Some unique design exploration for this one.</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/moonlake/1600/1100" alt="Moonlake" />
            </div>
          </MonthSection>

          <MonthSection month="JUNE" tag="[US_06_25]" width="200vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [JUN_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">On-chain Security for the Open Future.</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/onchain/1600/1100" alt="On-chain" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[JUN_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Hover based reveal effect exploration.</h4>
            </div>
            
            <div className="relative w-[400px] md:w-[500px] h-[500px] md:h-[600px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/tulips/1000/1200" alt="Tulips" />
            </div>
          </MonthSection>

          <MonthSection month="JULY" tag="[US_07_25]" width="250vw" bgColor="#1A1A1A" textColor="#D2B48C">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest text-white/70">[DIGITAL] [JUL_25]</span>
              <h4 className="text-3xl md:text-4xl font-medium leading-snug text-white">An interactive cinematic experience. Telling the story of Bordeaux&apos;s legendary terroir.</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-white rounded-full w-fit hover:bg-white hover:text-black transition-colors font-mono text-sm uppercase text-white">Open [+]</button>
              <h2 className="text-[8rem] md:text-[12rem] font-bold text-[#8B5A2B] leading-none mt-12 tracking-tighter uppercase">Symphony of Vines</h2>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/vines1/1600/1100" alt="Vines" />
            </div>
            
            <div className="relative w-[400px] md:w-[600px] h-[300px] md:h-[450px] shrink-0 shadow-2xl rounded-2xl overflow-hidden mt-32">
               <AnimatedImage src="https://picsum.photos/seed/vines2/1200/900" alt="Vines" />
            </div>
          </MonthSection>

          <MonthSection month="AUGUST" tag="[US_08_25]" width="250vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[MOTION] [AUG_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">A month of ideas as a wave of projects begin!</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/desk/1600/1100" alt="Desk" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[BRAND] [AUG_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Working hard on Kikk&apos;s Identity.</h4>
            </div>
            
            <div className="relative w-[500px] md:w-[700px] h-[500px] md:h-[700px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-black p-8">
               <AnimatedImage src="https://picsum.photos/seed/kikk_id/1400/1400" alt="Kikk Identity" imageClassName="mix-blend-screen" />
            </div>
          </MonthSection>

          <MonthSection month="SEPTEMBER" tag="[US_09_25]" width="250vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[BRAND] [SEP_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Early concepts for TradeXYZ.</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/tradexyz/1600/1100" alt="TradeXYZ" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[BRAND] [SEP_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Brand visual design for Kaiko kicks off with a wild mix of creative styles explored.</h4>
            </div>
            
            <div className="relative w-[500px] md:w-[700px] h-[350px] md:h-[500px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-black flex items-center justify-center">
               <AnimatedImage src="https://picsum.photos/seed/kaiko/1400/1000" alt="Kaiko" imageClassName="opacity-50" />
               <div className="text-white text-9xl font-bold z-10">W</div>
            </div>
          </MonthSection>

          <MonthSection month="OCTOBER" tag="[US_10_25]" width="200vw" bgColor="#FF66FF" textColor="#141414">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[BRAND] [OCT_25]</span>
              <h4 className="text-3xl md:text-4xl font-medium leading-snug">We launched Kikk Festival&apos;s 2025 identity and the team went over to Namur to join in the fun!</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-black rounded-full w-fit hover:bg-black hover:text-white transition-colors font-mono text-sm uppercase">Open [+]</button>
              <h2 className="text-[8rem] md:text-[12rem] font-bold text-[#2B00FF] leading-none mt-12 tracking-tighter uppercase">Kikk Festival</h2>
            </div>
            
            <div className="relative w-[400px] md:w-[600px] h-[400px] md:h-[600px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-[#2B00FF] p-8">
               <AnimatedImage src="https://picsum.photos/seed/kikk1/1000/1000" alt="Kikk" imageClassName="mix-blend-screen opacity-80" />
            </div>
            
            <div className="relative w-[300px] md:w-[400px] h-[450px] md:h-[600px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-black mt-32">
               <AnimatedImage src="https://picsum.photos/seed/kikk2/800/1200" alt="Kikk Merch" />
            </div>
          </MonthSection>

          <MonthSection month="NOVEMBER" tag="[US_11_25]" width="250vw">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[MOTION] [NOV_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Teaser animation for Paper Bunny&apos;s new opening in the...</h4>
            </div>
            
            <div className="relative w-[300px] md:w-[400px] h-[500px] md:h-[700px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/train/800/1400" alt="Train" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[BRAND] [NOV_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">TradeXYZ releases its new brand</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/tradexyz2/1600/1100" alt="TradeXYZ Brand" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest">[DIGITAL] [NOV_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">Our work with Poly goes live!</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/poly/1600/1100" alt="Poly" />
            </div>
          </MonthSection>

          <MonthSection month="DECEMBER" tag="[US_12_25]" width="250vw" bgColor="#001F3F" textColor="#FFFFFF">
            <div className="flex flex-col gap-6 max-w-md shrink-0">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest text-white/70">[DIGITAL] [DEC_25]</span>
              <h4 className="text-3xl md:text-4xl font-medium leading-snug">A fun end of year report for the visionary team at OceanX</h4>
              <button suppressHydrationWarning className="mt-4 px-6 py-2 border border-white rounded-full w-fit hover:bg-white hover:text-[#001F3F] transition-colors font-mono text-sm uppercase">Open [+]</button>
              <h2 className="text-[8rem] md:text-[12rem] font-bold text-white leading-none mt-12 tracking-tighter uppercase">OceanX</h2>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
               <AnimatedImage src="https://picsum.photos/seed/oceanx/1600/1100" alt="OceanX" />
            </div>
            
            <div className="relative w-[350px] md:w-[500px] h-[500px] md:h-[700px] shrink-0 shadow-2xl rounded-2xl overflow-hidden mt-24">
               <AnimatedImage src="https://picsum.photos/seed/oceanx2/1000/1400" alt="OceanX Mobile" />
            </div>

            <div className="flex flex-col gap-6 max-w-md shrink-0 ml-16 md:ml-32">
              <span className="text-xs font-mono uppercase opacity-50 tracking-widest text-white/70">[MOTION] [DEC_25]</span>
              <h4 className="text-4xl md:text-5xl font-medium leading-tight tracking-tight">More motion to close out the year.</h4>
            </div>
            
            <div className="relative w-[600px] md:w-[800px] h-[400px] md:h-[550px] shrink-0 shadow-2xl rounded-2xl overflow-hidden bg-[#D2B48C]">
               <AnimatedImage src="https://picsum.photos/seed/everyday/1600/1100" alt="Everyday" imageClassName="mix-blend-multiply opacity-80" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <h2 className="text-[6rem] md:text-[8rem] font-serif text-white mix-blend-overlay">Everyday</h2>
               </div>
            </div>
          </MonthSection>

          <OutroSection />

        </motion.div>
      </div>
    </section>
  );
}
