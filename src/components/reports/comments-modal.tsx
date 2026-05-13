"use client"

import { useState } from "react"
import { type Report, type User, addComment } from "@/lib/data-store"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { MessageSquare, Send, User as UserIcon } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] rounded-2xl border-border bg-card flex flex-col h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Comments
          </DialogTitle>
          <DialogDescription>
            Join the conversation about Ticket {report.ticketId}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto pr-2 space-y-4 my-4 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          {report.comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50 py-12">
              <MessageSquare className="h-12 w-12 mb-2" />
              <p>No comments yet. Be the first to share!</p>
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

        <div className="pt-4 border-t border-border">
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
