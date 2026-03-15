const fs = require('fs');
let code = fs.readFileSync('components/timeline.tsx', 'utf8');

const animatedImageCode = `function AnimatedImage({ src, alt, imageClassName }: { src: string, alt: string, imageClassName?: string }) {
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
        <Image src={src} alt={alt} fill className={\`object-cover \${imageClassName || ''}\`} />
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
}`;

code = code.replace(/function FlyingBug\(\) \{[\s\S]*?return \([\s\S]*?<\div>\s*<\/motion\.div>\s*\)\s*\}/, animatedImageCode);

code = code.replace(/<Image src="([^"]+)" alt="([^"]+)" fill className="([^"]+)" \/>/g, (match, src, alt, className) => {
  const imageClassName = className.replace('object-cover', '').trim();
  if (imageClassName) {
    return \`<AnimatedImage src="\${src}" alt="\${alt}" imageClassName="\${imageClassName}" />\`;
  }
  return \`<AnimatedImage src="\${src}" alt="\${alt}" />\`;
});

code = code.replace(/<MonthSection month="JANUARY" tag="\[US_01_25\]" width="300vw">\\s*<FlyingBug \\/>/, '<MonthSection month="JANUARY" tag="[US_01_25]" width="300vw">');

code = code.replace(/<div className="sticky top-0 flex h-screen items-center overflow-hidden">\\s*<motion\\.div style={{ x }} className="flex h-full items-center">/, \`<div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <FlyingBug progress={scrollYProgress} />
        <motion.div style={{ x }} className="flex h-full items-center">\`);

fs.writeFileSync('components/timeline.tsx', code);
