"use client"

import { useState } from "react"
import Image from "next/image"
import { Building2, Cog, Users, ImageIcon, ChevronDown, X } from "lucide-react"

const experiences = [
  {
    id: "haier",
    company: "海尔集团",
    role: "洗碗机研发（结构模块）实习生",
    period: "2025.01 — 2026.03",
    icon: Building2,
    color: "primary",
    summary: "参与洗碗机结构模块研发全流程，负责物料分析、DFMEA风险梳理与CAE仿真优化",
    responsibilities: [
      {
        title: "物料分析与降本增效",
        description:
          "负责物料数据整理与分析，使用Excel筛查可淘汰物料，系统优化模块路径、整合同类属性。通过系统物料匹配优化，减少32%新开物料，实现显著降本。",
      },
      {
        title: "设计风险梳理",
        description:
          "开展DFMEA分析与设计雷区梳理，系统梳理同类产品设计缺陷形成标准化避雷手册，输出风险管控建议措施，支撑项目全流程风险规避。",
      },
      {
        title: "三维评审与CAE分析",
        description:
          "完成结构件三维图评审与CAE分析，合作参与下喷淋臂仿真优化，促进优化方案提出，撰写CAE解析合格报告。CAE分析使喷淋臂间隙泄漏量降低35.9%。",
      },
      {
        title: "物料BOM管理",
        description:
          "协助建立并维护新品实验阶段的物料BOM，涵盖结构件、电子元器件、标准件等共200余项物料，确保BOM数据与3D模型、图纸版本100%一致。",
      },
    ],
    tags: ["DFMEA", "CAE分析", "SAP", "PDM", "物料降本", "SolidWorks"],
    achievements: ["喷淋臂间隙泄漏量降低35.9%", "减少32%新开物料"],
    // 图片占位: 添加图片后填入路径
    coverImage: "/images/experience/haier-cover.jpg",
    galleryImages: [
      { src: "/images/experience/haier-building.jpg", alt: "海尔大厦" },
      { src: "/images/experience/haier-screenshot.jpg", alt: "海尔工作截图" },
      { src: "/images/experience/haier-gallery-1.jpg", alt: "海尔实习照片1" },
      { src: "/images/experience/haier-gallery-2.jpg", alt: "海尔实习照片2" },
      { src: "/images/experience/haier-gallery-3.jpg", alt: "海尔实习照片3" },
      { src: "/images/experience/haier-gallery-4.jpg", alt: "海尔实习照片4" },
    ],
  },
  {
    id: "xinsha",
    company: "山东新沙单轨运输装备有限公司",
    role: "工程实习生",
    period: "2025.07 — 2025.08",
    icon: Cog,
    color: "accent",
    summary: "参与轨道运输装备的结构设计与优化，现场技术支持与问题排查",
    responsibilities: [
      {
        title: "CAD/SolidWorks建模出图",
        description:
          "使用CAD、SolidWorks完成零部件2D/3D建模与工程图绘制，确保图纸规范性与准确性。",
      },
      {
        title: "轨道设备结构优化",
        description:
          "参与轨道探伤机、制动系统结构优化，协助材料选型与力学分析，提升设备可靠性与性能表现。",
      },
      {
        title: "现场出差与技术支持",
        description:
          "赴设备使用现场进行实地调研与问题排查，收集一线反馈，推动设计方案的针对性改进，实现设计与实际需求的高效对接。",
      },
    ],
    tags: ["CAD", "SolidWorks", "结构优化", "力学分析", "现场调研"],
    achievements: [],
    coverImage: "/images/experience/xinsha-cover.png",
    galleryImages: [] as { src: string; alt: string }[],
  },
  {
    id: "xintai",
    company: "新泰市行政审批局",
    role: "青鸟计划实习生",
    period: "2024.07 — 2024.08",
    icon: Users,
    color: "chart-3",
    summary: "参与政务服务与行政管理工作，提升行政流程效率",
    responsibilities: [
      {
        title: "档案整理及公众号运营",
        description:
          "负责公文档案整理、电子化录入工作，同时参与公众号文案撰写，提升政务信息传播效率。",
      },
      {
        title: "日常活动组织策划",
        description:
          "负责会议统筹、现场协调与政策宣讲活动组织，确保各类活动顺利开展。",
      },
      {
        title: "行政流程效率提升",
        description:
          "优化文件流转流程，梳理审批环节，提升整体办公效率。",
      },
    ],
    tags: ["青鸟计划", "政务服务", "公众号运营", "活动策划"],
    achievements: [],
    coverImage: "/images/experience/qingniao-cover.jpeg",
    galleryImages: [
      { src: "/images/experience/qingniao-1.jpg", alt: "青鸟计划照片1" },
      { src: "/images/experience/qingniao-2.jpg", alt: "青鸟计划照片2" },
      { src: "/images/experience/qingniao-3.jpg", alt: "青鸟计划照片3" },
      { src: "/images/experience/qingniao-4.jpg", alt: "青鸟计划照片4" },
    ],
  },
]

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section id="experience" className="relative py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            实习经历
          </h2>
          <p className="text-muted-foreground">Experience</p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-4" />
        </div>

        {/* Experience Cards Grid */}
        <div className="grid gap-8">
          {experiences.map((exp) => {
            const IconComponent = exp.icon
            const isExpanded = expandedId === exp.id
            const colorStyles = {
              primary: {
                bg: "oklch(0.65 0.2 280 / 0.1)",
                text: "oklch(0.65 0.2 280)",
                border: "oklch(0.65 0.2 280 / 0.3)",
                hoverBorder: "oklch(0.65 0.2 280 / 0.65)",
                hoverShadow: "oklch(0.65 0.2 280 / 0.15)",
              },
              accent: {
                bg: "oklch(0.7 0.18 200 / 0.1)",
                text: "oklch(0.7 0.18 200)",
                border: "oklch(0.7 0.18 200 / 0.3)",
                hoverBorder: "oklch(0.7 0.18 200 / 0.65)",
                hoverShadow: "oklch(0.7 0.18 200 / 0.15)",
              },
              "chart-3": {
                bg: "oklch(0.75 0.2 350 / 0.1)",
                text: "oklch(0.75 0.2 350)",
                border: "oklch(0.75 0.2 350 / 0.3)",
                hoverBorder: "oklch(0.75 0.2 350 / 0.65)",
                hoverShadow: "oklch(0.75 0.2 350 / 0.15)",
              },
            }
            const colors = colorStyles[exp.color as keyof typeof colorStyles]

            return (
              <div
                key={exp.id}
                className="group bg-card/60 backdrop-blur-sm rounded-3xl border border-border/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[var(--hb)]"
                style={{
                  borderColor: isExpanded ? colors.border : undefined,
                  '--hb': colors.hoverBorder,
                  '--hs': colors.hoverShadow,
                } as React.CSSProperties}
              >
                {/* Card Header - Always visible */}
                <div
                  className="cursor-pointer"
                  onClick={() => toggleExpand(exp.id)}
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Image Area */}
                    <div className="relative w-full lg:w-80 h-48 lg:h-auto lg:min-h-[240px] bg-secondary/30 shrink-0">
                      {exp.coverImage ? (
                        <Image
                          src={exp.coverImage}
                          alt={`${exp.company} 实习照片`}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                          <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center"
                            style={{ backgroundColor: colors.bg }}
                          >
                            <IconComponent
                              className="w-8 h-8"
                              style={{ color: colors.text }}
                            />
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground/40 text-sm">
                            <ImageIcon className="w-4 h-4" />
                            <span>封面图占位</span>
                          </div>
                        </div>
                      )}
                      {/* Period badge on image */}
                      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-sm text-sm text-foreground">
                        {exp.period}
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-6 lg:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2">
                            {exp.company}
                          </h3>
                          <p
                            className="text-base font-medium mb-3"
                            style={{ color: colors.text }}
                          >
                            {exp.role}
                          </p>
                          <p className="text-muted-foreground leading-relaxed mb-4">
                            {exp.summary}
                          </p>

                          {/* Tags preview */}
                          <div className="flex flex-wrap gap-2">
                            {exp.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 text-xs rounded-full"
                                style={{
                                  backgroundColor: colors.bg,
                                  color: colors.text,
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                            {exp.tags.length > 4 && (
                              <span className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                                +{exp.tags.length - 4}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Expand indicator */}
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isExpanded
                              ? "bg-primary text-primary-foreground rotate-180"
                              : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                          }`}
                        >
                          <ChevronDown className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Achievements preview */}
                      {exp.achievements.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-border/50">
                          <div className="flex flex-wrap gap-3">
                            {exp.achievements.map((achievement, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-sm"
                              >
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: colors.text }}
                                />
                                <span className="text-foreground font-medium">
                                  {achievement}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 lg:px-8 pb-8 pt-2 border-t border-border/50">
                    {/* Close hint */}
                    <div className="flex justify-end mb-4">
                      <button
                        onClick={() => setExpandedId(null)}
                        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <X className="w-4 h-4" />
                        收起详情
                      </button>
                    </div>

                    {/* Detailed responsibilities */}
                    <div className="space-y-6 mb-8">
                      <h4 className="text-lg font-semibold text-foreground">
                        工作职责
                      </h4>
                      <div className="grid gap-4 md:grid-cols-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-secondary/30 border border-border/50"
                          >
                            <h5
                              className="font-semibold mb-2"
                              style={{ color: colors.text }}
                            >
                              {resp.title}
                            </h5>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {resp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* All tags */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-foreground mb-4">
                        技能标签
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-4 py-2 text-sm rounded-full"
                            style={{
                              backgroundColor: colors.bg,
                              color: colors.text,
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Gallery Images */}
                    {exp.galleryImages.length > 0 ? (
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-4">
                          相关照片
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {exp.galleryImages.map((img, idx) => (
                            <div
                              key={idx}
                              className="relative aspect-[4/3] rounded-xl overflow-hidden bg-secondary/50 group/img"
                            >
                              <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover group-hover/img:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 rounded-xl border border-dashed border-border/50 bg-secondary/10">
                        <div className="flex items-center justify-center gap-3 text-muted-foreground/50">
                          <ImageIcon className="w-5 h-5" />
                          <span>相册图片占位 - 添加图片后将在此展示</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
