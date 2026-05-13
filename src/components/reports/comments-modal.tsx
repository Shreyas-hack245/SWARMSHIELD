"use client"

import { useState } from "react"
import { type Report, type User, addComment } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { MessageSquare, Send, User as UserIcon, MapPin, AlertTriangle, Clock, Activity, Ticket } from "lucide-react"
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

export function CommentsModal({ 
  report, 
  user, 
  open, 
  onOpenChange,
  onCommentAdded
}: { 
  report: Report
  user: User | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onCommentAdded: () => void
}) {
  const [commentText, setCommentText] = useState("")

  const handleAddComment = () => {
    if (!user || !commentText.trim()) return
    addComment(report.id, commentText, user)
    setCommentText("")
    onCommentAdded()
  }

  const timeAgo = formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })
  const progressPercentage = report.status === "Cleaned" ? 100 : 35

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] rounded-2xl border-border bg-card flex flex-col h-[90vh] overflow-hidden p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border/50 bg-muted/20 shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2 text-xl font-bold font-mono">
              <Ticket className="h-5 w-5 text-primary" />
              {report.ticketId}
            </DialogTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className={`${riskColors[report.riskLevel]} border text-xs`}>
                {report.riskLevel} Risk
              </Badge>
              <Badge variant="outline" className={`${statusColors[report.status]} border text-xs`}>
                {report.status}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          {/* Report Details Section */}
          <div className="p-6 space-y-6 border-b border-border/50">
            <div className="rounded-xl overflow-hidden bg-muted relative h-48 w-full border border-border">
              {report.imageUrl ? (
                <img src={report.imageUrl} alt="Hazard" className="h-full w-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full"><AlertTriangle className="h-8 w-8 text-muted-foreground/50" /></div>
              )}
            </div>

            <div>
              <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-primary" /> Description
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-3 rounded-lg border border-border/50">
                {report.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5"/> Location</p>
                <p className="text-sm font-medium">{report.district} - {report.pincode}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground flex items-center gap-1.5"><Clock className="h-3.5 w-3.5"/> Reported</p>
                <p className="text-sm font-medium">{timeAgo}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1.5"><Activity className="h-3.5 w-3.5"/> Resolution Progress</span>
                <span className="font-bold">{progressPercentage}%</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-1000 ${report.status === "Cleaned" ? "bg-success" : "bg-warning"}`} style={{ width: `${progressPercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="p-6">
            <h4 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" /> Discussion Thread
            </h4>
            <div className="space-y-4">
              {report.comments.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-muted-foreground opacity-50 py-8 border border-dashed border-border rounded-xl">
                  <MessageSquare className="h-8 w-8 mb-2" />
                  <p className="text-sm">No comments yet. Be the first to share!</p>
                </div>
              ) : (
                report.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-8 w-8 border border-border shrink-0">
                  <AvatarImage src={comment.userAvatar} alt={comment.userName} />
                  <AvatarFallback><UserIcon className="h-4 w-4" /></AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">{comment.userName}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-muted/50 px-4 py-2.5 text-sm text-foreground border border-border/30">
                    {comment.text}
                  </div>
                </div>
              </div>
            ))
          )}
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-card p-4 shrink-0">
          {user ? (
            <div className="flex gap-3 items-end">
              <div className="flex-1 space-y-2">
                <Textarea
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="min-h-[80px] rounded-xl resize-none"
                />
              </div>
              <Button 
                size="icon" 
                className="h-10 w-10 rounded-xl shrink-0" 
                onClick={handleAddComment}
                disabled={!commentText.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <p className="text-center text-sm text-muted-foreground py-2">
              Please sign in to join the conversation.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
