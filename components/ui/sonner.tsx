"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { Check, Loader2 } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="top-center"
      offset={20}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "w-full max-w-[360px] p-4 rounded-2xl flex items-start gap-3 bg-[#262626] shadow-[0_4px_24px_rgba(0,0,0,0.25)]",
          title: "text-[15px] font-semibold text-white leading-tight",
          description: "text-[13px] text-[#a3a3a3] mt-0.5 leading-snug",
          actionButton: "ml-auto px-3 py-1.5 text-sm font-medium rounded-lg bg-white text-black hover:bg-white/90 transition-colors",
          cancelButton: "ml-auto px-3 py-1.5 text-sm font-medium rounded-lg bg-[#404040] text-white hover:bg-[#525252] transition-colors",
        },
      }}
      icons={{
        success: (
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          </div>
        ),
        error: (
          <div className="flex-shrink-0 text-[22px] leading-none">
            ⚠️
          </div>
        ),
        warning: (
          <div className="flex-shrink-0 text-[22px] leading-none">
            ⚠️
          </div>
        ),
        info: (
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          </div>
        ),
        loading: (
          <div className="flex-shrink-0">
            <Loader2 className="w-[22px] h-[22px] text-[#a3a3a3] animate-spin" />
          </div>
        ),
      }}
      {...props}
    />
  )
}

export { Toaster }
