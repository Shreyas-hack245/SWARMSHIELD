import { useState, useEffect } from "react"
import type { Report, User } from "@/lib/data-store"
import { Badge } from "@/components/ui/badge"
import { MapPin, Ticket, Calendar, ImageIcon, ThumbsUp, MessageSquare, Sparkles, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toggleUpvote, getCurrentUser } from "@/lib/data-store"
import { CommentsModal } from "./comments-modal"
import { formatDistanceToNow } from "date-fns"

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

  const timeAgo = formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })
  
  // Mock AI confidence based on ticket length/id for consistent display
  const aiConfidence = 85 + (report.ticketId.length % 10) + (report.id.length % 5)

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!user) return
    toggleUpvote(report.id, user.id)
    if (onUpdate) onUpdate()
  }

  const progressPercentage = report.status === "Cleaned" ? 100 : 35

  return (
    <>
      <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
        {/* Image Section - Before/After logic */}
        <div className="relative h-56 w-full overflow-hidden bg-muted/50 shrink-0">
          {report.status === "Cleaned" && report.postCleanupImageUrl ? (
            <div className="flex h-full w-full">
              <div className="relative w-1/2 border-r-2 border-background z-10 overflow-hidden">
                <img src={report.imageUrl} alt="Before" className="h-full w-full object-cover filter brightness-75 transition-transform duration-500 group-hover:scale-105" />
                <Badge variant="secondary" className="absolute bottom-2 left-2 bg-background/80 text-[10px] font-bold uppercase backdrop-blur-sm">Before</Badge>
              </div>
              <div className="relative w-1/2 overflow-hidden">
                <img src={report.postCleanupImageUrl} alt="After" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <Badge variant="secondary" className="absolute bottom-2 right-2 bg-success/90 text-success-foreground text-[10px] font-bold uppercase backdrop-blur-sm shadow-md">After Cleaned</Badge>
              </div>
            </div>
          ) : report.imageUrl ? (
            <img 
              src={report.imageUrl} 
              alt={report.description} 
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
            </div>
          )}
          
          {/* Top Overlays */}
          <div className="absolute left-3 top-3 flex gap-2 z-20">
            <Badge variant="outline" className={`${riskColors[report.riskLevel]} border text-xs backdrop-blur-md shadow-sm`}>
              {report.riskLevel} Risk
            </Badge>
            <Badge variant="outline" className={`${statusColors[report.status]} border text-xs backdrop-blur-md shadow-sm`}>
              {report.status}
            </Badge>
          </div>
          
          <div className="absolute right-3 top-3 z-20">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-md border border-border/50 text-[10px] flex items-center gap-1 shadow-sm">
              <Sparkles className="h-3 w-3 text-primary" />
              {aiConfidence}% Match
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-muted overflow-hidden">
          <div 
            className={cn("h-full transition-all duration-1000", report.status === "Cleaned" ? "bg-success" : "bg-warning")}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="flex flex-col flex-1 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono uppercase tracking-wider bg-muted/50 px-2 py-1 rounded-md">
              <Ticket className="h-3 w-3" />
              <span>{report.ticketId}</span>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
              <Clock className="h-3.5 w-3.5" />
              {timeAgo}
            </div>
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-foreground font-medium flex-1">
            {report.description}
          </p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-primary/5 p-2 rounded-lg border border-primary/10">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span className="truncate font-medium">{report.district} - {report.pincode}</span>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-border/50">
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-9 gap-2 rounded-xl px-3 hover:bg-primary/5 transition-all",
                isUpvoted && "text-primary hover:bg-primary/10 bg-primary/5"
              )}
              onClick={handleUpvote}
              disabled={!user}
            >
              <ThumbsUp className={cn("h-4 w-4 transition-transform active:scale-75", isUpvoted && "fill-current")} />
              <span className="text-sm font-bold">{report.upvotes.length}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-9 gap-2 rounded-xl px-3 hover:bg-secondary/50 transition-all"
              onClick={() => setCommentsOpen(true)}
            >
              <MessageSquare className="h-4 w-4" />
              <span className="text-sm font-bold">{report.comments.length}</span>
            </Button>

            <Button
              variant="default"
              size="sm"
              className="ml-auto h-9 text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-transform hover:scale-105"
              onClick={() => setCommentsOpen(true)}
            >
              View Details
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
