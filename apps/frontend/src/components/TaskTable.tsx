"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import useGetTaskQuery from "@/hooks/task/useListTaskQuery";
import useUpdateTaskStatusMutation from "@/hooks/task/useUpdateTaskMutation";
import useDeleteTaskMutation from "@/hooks/task/useDeleteTaskMutation";
import useTaskPostMutation from "@/hooks/task/usePostTaskMutation";

type Task = {
  id: string;
  name: string;
  description: string;
  status: "Pending" | "Completed";
};

export default function TasksTable() {
  const { data: tasks = [], isLoading } = useGetTaskQuery();
  const updateTaskStatusMutate = useUpdateTaskStatusMutation();
  const deleteTaskMutate = useDeleteTaskMutation();

  useEffect(() => {
    console.log(tasks, "Tasks");
  }, [tasks, isLoading]);

  const deleteTask = async (id: string) => {
    await deleteTaskMutate.mutateAsync(id);
  };

  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === "Completed" ? "Pending" : "Completed";
    console.log(task.id);

    await updateTaskStatusMutate.mutateAsync({
      id: task.id,
      status: newStatus,
    });
  };

  if (isLoading) return <p>Loading tasks...</p>;

  return (
    <div className="space-y-6">
      {/* Task Table */}
      <Table>
        {/* <TableCaption>Your task list</TableCaption> */}
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px]">Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task: Task) => (
            <TableRow key={task.id}>
              <TableCell className="font-medium">{task.name}</TableCell>
              <TableCell>{task.description}</TableCell>
              <TableCell>
                {task.status === "Completed" ? (
                  <span className="text-green-600 font-semibold">
                    Completed
                  </span>
                ) : (
                  <span className="text-yellow-600 font-semibold">Pending</span>
                )}
              </TableCell>
              <TableCell className="text-right space-x-2">
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </Button>
                <Button
                  size="sm"
                  onClick={() => toggleStatus(task)}
                  variant={
                    task.status === "Completed" ? "secondary" : "default"
                  }
                >
                  {task.status === "Completed"
                    ? "Mark Pending"
                    : "Mark Complete"}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
