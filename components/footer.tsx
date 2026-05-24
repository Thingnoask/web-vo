export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="relative py-8 border-t border-border/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4">
          {/* Copyright */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>© {currentYear} 陈垬钰</span>
          </div>
          
          {/* Built with */}
          <p className="text-xs text-muted-foreground/60">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
