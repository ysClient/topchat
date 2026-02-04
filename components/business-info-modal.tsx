"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Building2, Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react"

interface BusinessInfoModalProps {
  children: React.ReactNode
}

export function BusinessInfoModal({ children }: BusinessInfoModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            사업자 정보
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-sm">
          {/* 회사명 */}
          <div className="pb-3 border-b border-border">
            <h3 className="font-semibold text-base">TOPCOMEDIA Corp.</h3>
          </div>

          {/* 정보 리스트 */}
          <div className="space-y-3">
            <InfoItem label="대표이사" value="유정석" />
            <InfoItem label="사업자등록번호" value="220-87-42930" />
            <InfoItem
              label="통신판매업신고번호"
              value="제2024-서울구로-2136호"
              link={{
                href: "https://www.ftc.go.kr/bizCommPop.do?reserve_k=iwb&wrkr_no=2208742930",
                text: "사업자 확인"
              }}
            />
          </div>

          {/* 연락처 */}
          <div className="pt-3 border-t border-border space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground leading-relaxed">
                서울특별시 구로구 디지털로 26길 38, 8층<br />
                (구로동, G-Tower)
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <a
                href="tel:1644-1531"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                1644-1531
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <a
                href="mailto:toptoon@toptoon.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                toptoon@toptoon.com
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground">
                운영시간 10:00 ~ 18:00 (점심시간 제외)
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface InfoItemProps {
  label: string
  value: string
  link?: {
    href: string
    text: string
  }
}

function InfoItem({ label, value, link }: InfoItemProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className="font-medium">{value}</span>
        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
          >
            {link.text}
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  )
}
