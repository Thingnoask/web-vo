import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient circle - similar to reference image */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-gradient-to-br from-primary/30 via-accent/20 to-transparent blur-3xl" />
        {/* Smaller accent circle */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-chart-3/10 blur-2xl" />
        {/* Background text - SERGIO style */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-bold text-foreground/[0.03] whitespace-nowrap select-none pointer-events-none">
          CHEN
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-foreground">你好</span>
                <span className="inline-block animate-wave ml-2">👋</span>
                <span className="text-foreground">,</span>
                <br />
                <span className="text-foreground">我是</span>
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  陈垬钰
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-medium tracking-wide uppercase">
                A Brave Climber in the World of Product Design
              </p>
            </div>

            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              <p>
                <span className="text-primary font-semibold">机械工程</span> ×{" "}
                <span className="text-accent font-semibold">AI 工具链</span> ×{" "}
                <span className="text-chart-3 font-semibold">数据驱动</span>的结构设计师
              </p>
              <p>
                一个在产品设计届努力攀登的新生，
                <br />
                拥有一颗毫无边界的好奇心和一股心无旁骛的探索力
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="gap-2 px-8">
                了解更多
                <ArrowDown className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 px-8">
                查看项目
              </Button>
            </div>
          </div>

          {/* Right side - Full character with soft glow aura */}
          <div className="relative flex justify-center lg:justify-end lg:pr-8">
            {/* Soft glowing aura behind character */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-96 h-96 sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-b from-primary/25 via-accent/15 to-chart-3/8 blur-3xl" />

            {/* Ground-level soft shadow */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-56 h-10 sm:w-64 sm:h-12 md:w-80 md:h-14 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-xl rounded-full" />

            {/* Full body character image - no crop */}
            <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] md:w-96 md:h-[520px] z-10">
              <Image
                src="/images/avatar.png"
                alt="陈垬钰"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-muted-foreground text-sm">向下滚动</span>
          <ArrowDown className="w-5 h-5 text-primary" />
        </div>
      </div>
    </section>
  )
}
