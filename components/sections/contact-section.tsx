"use client"

import { useState } from "react"
import { Mail, Phone, Copy, Check, Download, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = {
  phone: "150-9281-0569",
  email: "chenhongyu0569@163.com",
  // 微信二维码图片占位 - 添加后取消注释
  wechatQR: "/images/wechat-qr.png",
  resumePDF: "/files/陈垬钰-简历.pdf",
}

export function ContactSection() {
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyToClipboard = async (text: string, type: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(text.replace(/-/g, ""))
      if (type === "phone") {
        setCopiedPhone(true)
        setTimeout(() => setCopiedPhone(false), 2000)
      } else {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 2000)
      }
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-t from-primary/10 via-accent/5 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            联系我
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            如果您对我的经历感兴趣，或者有任何合作机会，欢迎与我联系
          </p>
        </div>

        {/* WeChat QR Code */}
        <div className="flex justify-center mb-12">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/70">
            {contactInfo.wechatQR ? (
              <img
                src={contactInfo.wechatQR}
                alt="微信二维码"
                className="w-48 h-48 rounded-xl"
              />
            ) : (
              <div className="w-48 h-48 rounded-xl bg-secondary/50 border-2 border-dashed border-border flex flex-col items-center justify-center gap-3">
                <MessageCircle className="w-12 h-12 text-muted-foreground/50" />
                <span className="text-sm text-muted-foreground/50">微信二维码占位</span>
              </div>
            )}
            <p className="text-center text-sm text-muted-foreground mt-4">
              扫码添加微信
            </p>
          </div>
        </div>

        {/* Contact info */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="flex items-center gap-3 text-lg">
            <Phone className="w-5 h-5 text-primary" />
            <span className="text-foreground font-medium">{contactInfo.phone}</span>
            <span className="text-muted-foreground text-sm">(微信同号)</span>
          </div>
          <div className="flex items-center gap-3 text-lg">
            <Mail className="w-5 h-5 text-accent" />
            <span className="text-foreground font-medium">{contactInfo.email}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            variant="outline"
            className="gap-2 min-w-[160px]"
            onClick={() => copyToClipboard(contactInfo.phone, "phone")}
          >
            {copiedPhone ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                已复制
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                一键复制电话
              </>
            )}
          </Button>

          <Button
            variant="outline"
            className="gap-2 min-w-[160px]"
            onClick={() => copyToClipboard(contactInfo.email, "email")}
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                已复制
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                一键复制邮箱
              </>
            )}
          </Button>

          <Button asChild className="gap-2 min-w-[160px]">
            <a href={contactInfo.resumePDF} download>
              <Download className="w-4 h-4" />
              下载 PDF 简历
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
