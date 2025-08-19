import TasksTable from "@/components/TaskTable";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import useTaskPostMutation from "@/hooks/task/usePostTaskMutation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/tasks/_layout/")({
  component: RouteComponent,
});

function RouteComponent() {
  const postTaskMutate = useTaskPostMutation();
  // Add Task form state
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTask = async () => {
    if (!name.trim()) return;
    await postTaskMutate.mutateAsync({
      name,
      description,
    });
    setName("");
    setDescription("");
    setOpen(false);
  };
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">Tasks</h1>
        <Button
          onClick={(e) => {
            setOpen(!open);
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> Add Task
        </Button>
      </div>

      {/* Add Task Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        {/* <DialogTrigger asChild>
          <Button>Add Task</Button>
        </DialogTrigger> */}
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Task</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Task name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Button onClick={handleAddTask} disabled={postTaskMutate.isPending}>
              {postTaskMutate.isPending ? "Adding..." : "Add Task"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Task table */}
      <TasksTable />
    </div>
  );
}
