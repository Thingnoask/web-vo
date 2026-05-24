"use client"

import { useState } from "react"
import Image from "next/image"
import { GraduationCap, Award, BookOpen, ChevronDown, FileCheck, ImageIcon } from "lucide-react"

// 证书数据 - 添加证书后在此填写
// 示例格式：
// { id: "cert-1", name: "证书名称", date: "获得时间", image: "/images/certificates/xxx.jpg" }
const certificates: { id: string; name: string; date: string; image: string | null }[] = [
  { id: "cert-1", name: "中国机器人及人工智能大赛", date: "2025", image: "/images/certificates/jiqiren.png" },
  { id: "cert-2", name: "全国大学生智能制造大赛", date: "2025", image: "/images/certificates/zhineng-zhizao.jpg" },
  { id: "cert-3", name: "成图大赛", date: "2025", image: "/images/certificates/chengtu.jpg" },
  { id: "cert-4", name: "物理实验大赛", date: "2025", image: "/images/certificates/wuli-shiyan.jpg" },
  { id: "cert-5", name: "青鸟计划实习证书", date: "2024", image: "/images/certificates/qingniao-cert.jpg" },
  { id: "cert-6", name: "省级荣誉证书", date: "2025", image: "/images/certificates/cert-01.jpg" },
  { id: "cert-7", name: "省级荣誉证书", date: "2025", image: "/images/certificates/cert-02.jpg" },
  { id: "cert-8", name: "山东省运动会优秀志愿者", date: "2025", image: "/images/certificates/cert-03.jpg" },
  { id: "cert-9", name: "校级奖学金证书", date: "2025", image: "/images/certificates/cert-04.jpg" },
  { id: "cert-10", name: "校级奖学金证书", date: "2024", image: "/images/certificates/cert-05.jpg" },
  { id: "cert-11", name: "校级奖学金证书", date: "2024", image: "/images/certificates/cert-06.jpg" },
  { id: "cert-12", name: "优秀学生证书", date: "2025", image: "/images/certificates/cert-07.jpg" },
]

export function EducationSection() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <section
      id="education"
      className="relative py-24 md:py-32"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            教育背景
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        {/* Education card */}
        <div className="max-w-3xl mx-auto">
          <div className="group bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/70 overflow-hidden">
            {/* Main content */}
            <div className="p-8 md:p-10">
              {/* Header */}
              <div className="flex items-start gap-5 mb-8">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                    青岛科技大学
                  </h3>
                  <p className="text-lg text-primary font-medium">机械工程</p>
                  <p className="text-muted-foreground mt-1">
                    本科 · 2023.09 — 2027.06
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border mb-8" />

              {/* Courses */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-accent" />
                  <h4 className="text-base font-semibold text-foreground">主修课程</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["机械原理", "材料力学", "机械制图", "计算机辅助绘图"].map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Honors */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-primary" />
                  <h4 className="text-base font-semibold text-foreground">荣誉奖项</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "CET-6",
                    "校级奖学金 ×6",
                    "省级奖项 ×5",
                    "优秀学生",
                  ].map((honor) => (
                    <span
                      key={honor}
                      className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm font-medium"
                    >
                      {honor}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Expandable certificates section */}
            <div className="border-t border-border">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full px-8 md:px-10 py-4 flex items-center justify-between text-left hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-accent" />
                  <span className="font-medium text-foreground">查看证书详情</span>
                  <span className="text-sm text-muted-foreground">({certificates.length} 项)</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Expanded content */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-8 md:px-10 pb-8">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {certificates.map((cert) => (
                      <div
                        key={cert.id}
                        className="group relative bg-secondary/50 rounded-xl overflow-hidden border border-border hover:border-primary/70 transition-all hover:-translate-y-1 hover:shadow-lg"
                      >
                        {/* Certificate image or placeholder */}
                        <div className="aspect-[4/3] relative bg-secondary/80">
                          {cert.image ? (
                            <Image
                              src={cert.image}
                              alt={cert.name}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 gap-2">
                              <ImageIcon className="w-8 h-8" />
                              <span className="text-xs">证书图片</span>
                            </div>
                          )}
                        </div>

                        {/* Certificate info */}
                        <div className="p-3">
                          <h5 className="text-sm font-medium text-foreground line-clamp-1">
                            {cert.name}
                          </h5>
                          <p className="text-xs text-muted-foreground mt-1">
                            {cert.date}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
