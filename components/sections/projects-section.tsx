"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Bot,
  Cpu,
  Users,
  ChevronDown,
  Box,
  ImageIcon,
  Award,
  Target,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Project {
  id: string
  title: string
  role: string
  period: string
  icon: React.ElementType
  color: string
  summary: string
  details: string[]
  achievements: string[]
  tags: string[]
  coverImage?: string
  modelPlaceholder?: boolean // 是否显示3D模型占位
  galleryImages?: { src: string; alt: string }[]
}

const projects: Project[] = [
  {
    id: "dishwasher",
    title: "沙特 HDWE13-48SC3SA 洗碗机",
    role: "成员",
    period: "2025.01 — 2026.02",
    icon: Cpu,
    color: "primary",
    summary:
      "参与海尔集团针对沙特市场的洗碗机新品开发，负责 DFMEA 分析、CAE 仿真优化与物料 BOM 管理。",
    details: [
      "参与 DFMEA 分析与设计风险管控：系统梳理同类产品设计缺陷，形成标准化避雷手册，支撑项目全流程风险规避",
      "合作参与下喷淋臂仿真优化，促进优化方案提出，撰写 CAE 解析合格报告",
      "参与完成 3 项性能测试验证，保障方案落地可靠性",
      "协助建立并维护新品实验阶段的物料 BOM，涵盖结构件、电子元器件、标准件等共 200 余项物料，确保 BOM 数据与 3D 模型、图纸版本 100% 一致",
    ],
    achievements: [
      "CAE 分析喷淋臂间隙泄漏量降低 35.9%",
      "通过系统物料匹配优化，减少 32% 新开物料，实现显著降本",
    ],
    tags: ["DFMEA", "CAE 仿真", "BOM 管理", "物料降本", "SolidWorks"],
    // coverImage: "/images/projects/dishwasher-cover.jpg",
    modelPlaceholder: true,
    galleryImages: [],
  },
  {
    id: "robot",
    title: "智能家居养老机器人",
    role: "负责人",
    period: "2025.03 — 2025.06",
    icon: Bot,
    color: "accent",
    summary:
      "主导设计面向居家养老场景的智能服务机器人，集成机械臂抓取与自主导航功能。",
    details: [
      "主导机械臂与小车结构设计、三维建模及功能实现",
      "集成蓝牙通信模块实现远程控制",
      "采用超声波传感器进行障碍物检测与自主避障导航",
      "基于 OpenCV 实现手势识别与目标物体抓取功能",
    ],
    achievements: ["获山东省中国机器人及人工智能大赛二等奖"],
    tags: ["机械设计", "OpenCV", "嵌入式开发", "省赛获奖", "蓝牙通信"],
    // coverImage: "/images/projects/robot-cover.jpg",
    modelPlaceholder: true,
    galleryImages: [],
  },
  {
    id: "sanxiaxiang",
    title: "「三下乡」社会实践",
    role: "负责人",
    period: "2024.07 — 2024.08",
    icon: Users,
    color: "chart-3",
    summary:
      "带领团队深入农村开展社会实践调研，聚焦现代化农业发展与乡村振兴主题。",
    details: [
      "负责团队管理与任务分工协调，统筹实践全流程",
      "组织开展现代化农业调研与数据收集",
      "主笔撰写实践报告《「归雁汇智·聚力兴邦」——现代化农业的调查研究与宣传推广》",
    ],
    achievements: [
      "获评青岛科技大学暑期社会实践重点队",
      "实践报告成功发表",
    ],
    tags: ["团队管理", "社会调研", "报告撰写", "乡村振兴"],
    coverImage: "/images/projects/sanxiaxiang-cover.png",
    galleryImages: [
      { src: "/images/projects/sanxiaxiang-1.jpg", alt: "三下乡照片1" },
      { src: "/images/projects/sanxiaxiang-2.jpg", alt: "三下乡照片2" },
      { src: "/images/projects/sanxiaxiang-3.jpg", alt: "三下乡照片3" },
      { src: "/images/projects/sanxiaxiang-4.jpg", alt: "三下乡照片4" },
      { src: "/images/projects/sanxiaxiang-5.jpg", alt: "三下乡照片5" },
      { src: "/images/projects/sanxiaxiang-6.jpg", alt: "三下乡照片6" },
    ],
  },
]

const colorMap: Record<string, { bg: string; text: string; border: string; hoverBorder: string; hoverShadow: string }> = {
  primary: {
    bg: "bg-primary/10",
    text: "text-primary",
    border: "border-primary/30",
    hoverBorder: "border-primary/60",
    hoverShadow: "shadow-primary/15",
  },
  accent: {
    bg: "bg-accent/10",
    text: "text-accent",
    border: "border-accent/30",
    hoverBorder: "border-accent/60",
    hoverShadow: "shadow-accent/15",
  },
  "chart-3": {
    bg: "bg-chart-3/10",
    text: "text-chart-3",
    border: "border-chart-3/30",
    hoverBorder: "border-chart-3/60",
    hoverShadow: "shadow-chart-3/15",
  },
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <section id="projects" className="relative py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-primary/5 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            项目经历
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        {/* Projects list */}
        <div className="space-y-6">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id
            const colors = colorMap[project.color]
            const Icon = project.icon

            return (
              <div
                key={project.id}
                className={cn(
                  "bg-card/60 backdrop-blur-sm rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group",
                  isExpanded ? colors.border : "border-border/50",
                  colors.hoverBorder,
                  colors.hoverShadow
                )}
              >
                {/* Main card - clickable */}
                <button
                  onClick={() => toggleExpand(project.id)}
                  className="w-full text-left"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Cover image / placeholder */}
                    <div className="relative w-full md:w-72 lg:w-80 shrink-0">
                      <div
                        className={cn(
                          "aspect-[4/3] md:aspect-square flex items-center justify-center",
                          colors.bg
                        )}
                      >
                        {project.coverImage ? (
                          <Image
                            src={project.coverImage}
                            alt={project.title}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className={cn("w-full h-full", colors.bg)} />
                        )}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span
                                className={cn(
                                  "px-2 py-0.5 rounded-full text-xs font-medium",
                                  colors.bg,
                                  colors.text
                                )}
                              >
                                {project.role}
                              </span>
                              <span>{project.period}</span>
                            </div>
                          </div>
                          <ChevronDown
                            className={cn(
                              "w-6 h-6 text-muted-foreground transition-transform duration-300 shrink-0",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      {/* Tags preview */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs rounded-full bg-secondary/50 text-muted-foreground"
                          >
                            #{tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="px-2 py-1 text-xs text-muted-foreground">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expanded content */}
                <div
                  className={cn(
                    "grid transition-all duration-500 ease-in-out",
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-2 border-t border-border/50">
                      {/* Details */}
                      <div className="mb-6">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                          <Target className={cn("w-4 h-4", colors.text)} />
                          主要工作
                        </h4>
                        <ul className="space-y-2">
                          {project.details.map((detail, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3 text-sm text-muted-foreground"
                            >
                              <span
                                className={cn(
                                  "w-1.5 h-1.5 rounded-full mt-2 shrink-0",
                                  colors.bg.replace("/10", "")
                                )}
                              />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Achievements */}
                      {project.achievements.length > 0 && (
                        <div className="mb-6">
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                            <Award className={cn("w-4 h-4", colors.text)} />
                            项目成果
                          </h4>
                          <ul className="space-y-2">
                            {project.achievements.map((achievement, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm"
                              >
                                <CheckCircle2
                                  className={cn(
                                    "w-4 h-4 mt-0.5 shrink-0",
                                    colors.text
                                  )}
                                />
                                <span className={colors.text}>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* All tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={cn(
                              "px-3 py-1 text-xs rounded-full",
                              colors.bg,
                              colors.text
                            )}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Gallery images */}
                      {project.galleryImages &&
                        project.galleryImages.length > 0 && (
                          <div className="mt-4">
                            <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                              <ImageIcon className={cn("w-4 h-4", colors.text)} />
                              项目图片
                            </h4>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                              {project.galleryImages.map((img, idx) => (
                                <div
                                  key={idx}
                                  className="relative aspect-[4/3] rounded-lg overflow-hidden bg-secondary/50"
                                >
                                  <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-300"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      {/* Image placeholder when no gallery */}
                      {(!project.galleryImages ||
                        project.galleryImages.length === 0) && (
                          <div className="rounded-xl border border-dashed border-border/50 bg-secondary/20 p-6">
                            <div className="flex items-center justify-center gap-2 text-muted-foreground/50">
                              <ImageIcon className="w-5 h-5" />
                              <span className="text-sm">
                                图片占位 - 添加图片后将在此显示
                              </span>
                            </div>
                          </div>
                        )}
                    </div>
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
