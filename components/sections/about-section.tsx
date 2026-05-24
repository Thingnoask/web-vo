import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-accent/5 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            关于我
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div className="group bg-card/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/70">
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                机械工程背景的结构设计师，习惯用数字化工具提效。
              </p>
              
              <p className="text-muted-foreground leading-relaxed mt-6">
                在海尔完成过 <span className="text-primary font-medium">DFMEA 风险管控</span>与{" "}
                <span className="text-accent font-medium">CAE 仿真优化</span>，
                也主导过跨学科的<span className="text-chart-3 font-medium">养老机器人项目</span>。
              </p>
              
              <p className="text-muted-foreground leading-relaxed mt-6">
                相信工程问题可以用<span className="text-primary font-medium">数据思维</span> +{" "}
                <span className="text-accent font-medium">AI 工具链</span>找到更优解。
              </p>
            </div>
          </div>
          
          {/* Resume download */}
          <div className="flex justify-center">
            <Button asChild className="gap-2">
              <a href="/files/陈垬钰-简历.pdf" download>
                <Download className="w-4 h-4" />
                下载个人简历
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
