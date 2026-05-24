"use client"

import { useState } from "react"
import { PenTool, Building2, Sparkles } from "lucide-react"

const skillCategories = [
  {
    title: "设计工具",
    icon: PenTool,
    color: "primary",
    skills: [
      { name: "SolidWorks", useCase: "养老机器人机械臂 3D 建模" },
      { name: "AutoCAD", useCase: "工程图纸绘制与标注" },
      { name: "Creo", useCase: "参数化产品设计" },
      { name: "ANSYS", useCase: "结构应力与模态仿真分析" },
      { name: "KeyShot", useCase: "产品渲染与可视化呈现" },
    ],
  },
  {
    title: "企业系统",
    icon: Building2,
    color: "accent",
    skills: [
      { name: "SAP", useCase: "物料管理与 BOM 查询" },
      { name: "PDM", useCase: "产品数据与版本管理" },
      { name: "飞书", useCase: "团队协作与项目管理" },
      { name: "Excel", useCase: "数据分析与物料筛选" },
    ],
  },
  {
    title: "AI & 开发",
    icon: Sparkles,
    color: "chart-3",
    skills: [
      { name: "Claude Code", useCase: "AI 辅助代码开发" },
      { name: "Cursor", useCase: "智能编程与代码补全" },
      { name: "Trae", useCase: "AI 工作流自动化" },
      { name: "OpenCV", useCase: "轮毂缺陷视觉检测" },
      { name: "Stable Diffusion", useCase: "AI 图像生成与设计辅助" },
      { name: "Python", useCase: "数据处理与自动化脚本" },
    ],
  },
]

export function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 rounded-full bg-accent/5 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            技能与工具
          </h2>
          <p className="text-muted-foreground">Skills & Tools</p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        {/* Skills grid - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            const colorStyles = {
              primary: {
                card: "hover:border-primary/60 hover:shadow-primary/10",
                iconBg: "bg-primary/10",
                iconText: "text-primary",
                title: "text-primary",
                skillHover: "hover:bg-primary/10 hover:text-primary hover:border-primary/30",
              },
              accent: {
                card: "hover:border-accent/60 hover:shadow-accent/10",
                iconBg: "bg-accent/10",
                iconText: "text-accent",
                title: "text-accent",
                skillHover: "hover:bg-accent/10 hover:text-accent hover:border-accent/30",
              },
              "chart-3": {
                card: "hover:border-chart-3/60 hover:shadow-chart-3/10",
                iconBg: "bg-chart-3/10",
                iconText: "text-chart-3",
                title: "text-chart-3",
                skillHover: "hover:bg-chart-3/10 hover:text-chart-3 hover:border-chart-3/30",
              },
            }[category.color]!

            return (
              <div
                key={category.title}
                className={`group bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${colorStyles.card}`}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl ${colorStyles.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className={`w-5 h-5 ${colorStyles.iconText}`} />
                  </div>
                  <h3 className={`text-lg font-semibold ${colorStyles.title}`}>{category.title}</h3>
                </div>
                
                {/* Skills list */}
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="relative"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div
                        className={`px-4 py-2.5 rounded-lg border border-border/30 bg-secondary/30 text-foreground text-sm font-medium cursor-default transition-all duration-200 ${colorStyles.skillHover}`}
                      >
                        {skill.name}
                      </div>
                      
                      {/* Tooltip with use case */}
                      {hoveredSkill === skill.name && (
                        <div className="absolute left-0 right-0 top-full mt-2 z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                          <div className="bg-card border border-border/50 rounded-lg px-3 py-2 shadow-lg">
                            <p className="text-xs text-muted-foreground">
                              <span className="text-foreground font-medium">应用场景：</span>
                              {skill.useCase}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Hint text */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground/60 text-sm">
            悬停查看使用场景
          </p>
        </div>
      </div>
    </section>
  )
}
