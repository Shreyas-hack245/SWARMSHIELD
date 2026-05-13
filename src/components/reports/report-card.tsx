import { useState, useEffect } from "react"
import type { Report, User } from "@/lib/data-store"
import { Badge } from "@/components/ui/badge"
import { MapPin, Ticket, Calendar, ImageIcon, ThumbsUp, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toggleUpvote, getCurrentUser } from "@/lib/data-store"
import { CommentsModal } from "./comments-modal"

const riskColors: Record<string, string> = {
  Low: "bg-success/10 text-success border-success/20",
  Medium: "bg-warning/10 text-warning border-warning/20",
  High: "bg-destructive/10 text-destructive border-destructive/20",
}

const statusColors: Record<string, string> = {
  Pending: "bg-warning/10 text-warning border-warning/20",
  Cleaned: "bg-success/10 text-success border-success/20",
}

export function ReportCard({ report, onUpdate }: { report: Report, onUpdate?: () => void }) {
  const [user, setUser] = useState<User | null>(null)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [isUpvoted, setIsUpvoted] = useState(false)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    if (currentUser) {
      setIsUpvoted(report.upvotes.includes(currentUser.id))
    }
  }, [report.upvotes, report.comments, commentsOpen])

  const date = new Date(report.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!user) return
    toggleUpvote(report.id, user.id)
    if (onUpdate) onUpdate()
  }

  return (
    <>
      <div className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        {/* Image Section */}
        <div className="relative h-44 w-full overflow-hidden bg-muted/50">
          {report.imageUrl ? (
            <img 
              src={report.imageUrl} 
              alt={report.description} 
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
            </div>
          )}
          <div className="absolute left-3 top-3 flex gap-2 z-10">
            <Badge variant="outline" className={`${riskColors[report.riskLevel]} border text-xs backdrop-blur-md`}>
              {report.riskLevel} Risk
            </Badge>
            <Badge variant="outline" className={`${statusColors[report.status]} border text-xs backdrop-blur-sm`}>
              {report.status}
            </Badge>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
              <Ticket className="h-3 w-3" />
              <span>{report.ticketId}</span>
            </div>
            <div className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {date}
            </div>
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-foreground font-medium min-h-[2.5rem]">
            {report.description}
          </p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground pb-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary/70" />
            <span className="truncate">{report.district} - {report.pincode}</span>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-8 gap-2 rounded-lg px-2 hover:bg-primary/5",
                isUpvoted && "text-primary hover:bg-primary/10"
              )}
              onClick={handleUpvote}
              disabled={!user}
            >
              <ThumbsUp className={cn("h-3.5 w-3.5", isUpvoted && "fill-current")} />
              <span className="text-xs font-bold">{report.upvotes.length}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-2 rounded-lg px-2 hover:bg-secondary/50"
              onClick={() => setCommentsOpen(true)}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span className="text-xs font-bold">{report.comments.length}</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="ml-auto h-8 text-[10px] font-bold uppercase tracking-wider rounded-lg"
            >
              Details
            </Button>
          </div>
        </div>
      </div>

      <CommentsModal 
        report={report}
        user={user}
        open={commentsOpen}
        onOpenChange={setCommentsOpen}
        onCommentAdded={() => onUpdate && onUpdate()}
      />
    </>
  )
}
