"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import { PriorityBadge } from "@/components/priority-badge"
import { ApprovalDialog } from "@/components/approval-dialog"
import { CheckCircle, XCircle, Calendar, User } from "lucide-react"
import type { Update } from "@/lib/data"
import { format } from "date-fns"

interface UpdateTableProps {
  updates: Update[]
  onUpdateProcessed: () => void
  title: string
  description: string
}

export function UpdateTable({ updates, onUpdateProcessed, title, description }: UpdateTableProps) {
  const [selectedUpdate, setSelectedUpdate] = useState<Update | null>(null)
  const [dialogAction, setDialogAction] = useState<"approve" | "reject">("approve")
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleApprove = (update: Update) => {
    setSelectedUpdate(update)
    setDialogAction("approve")
    setDialogOpen(true)
  }

  const handleReject = (update: Update) => {
    setSelectedUpdate(update)
    setDialogAction("reject")
    setDialogOpen(true)
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
    setSelectedUpdate(null)
  }

  if (updates.length === 0) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">No updates to display.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card className="border-border">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead>Engineer</TableHead>
                  <TableHead>Feature</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {updates.map((update, index) => (
                  tr
                    key={update.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-border hover:bg-muted/50"
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium">{update.engineerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{update.featureTitle}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {update.featureKey}
                          </Badge>
                          {update.readyForClient && (
                            <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 text-xs">
                              Client Ready
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={update.status} />
                    </TableCell>
                    <TableCell>
                      <PriorityBadge priority={update.priority} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(update.submittedAt), "MMM d")}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {!update.approved && !update.rejected && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleApprove(update)}
                              className="bg-green-500 hover:bg-green-600 text-white"
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleReject(update)}>
                              <XCircle className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </>
                        )}
                        {(update.approved || update.rejected) && (
                          <Badge
                            variant={update.approved ? "default" : "destructive"}
                            className={update.approved ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
                          >
                            {update.approved ? "Approved" : "Rejected"}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ApprovalDialog
        update={selectedUpdate}
        isOpen={dialogOpen}
        onClose={handleDialogClose}
        onSuccess={onUpdateProcessed}
        action={dialogAction}
      />
    </>
  )
}
