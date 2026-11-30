"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { confirmDelete } from "@/lib/swal";
import { deleteUser } from "@/server/actions/user";
import { Loader2, Trash2 } from "lucide-react";

interface DeleteUserButtonProps {
  userId: string;
  onSuccess?: () => void;
}

const DeleteUserButton = ({ userId, onSuccess }: DeleteUserButtonProps) => {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (isPending) return;

    startTransition(async () => {
      try {
        const confirmed = await confirmDelete(
          "Delete User?",
          "Are you sure you want to delete this user?",
        );

        if (!confirmed) return;

        const res = await deleteUser(userId);

        if (res.success) {
          toast({
            title: "Success! 🎉",
            description: res.message,
            className: "bg-green-100 text-green-800 border-green-300",
          });

          onSuccess?.();
        } else {
          toast({
            title: "Error",
            description: res.message,
            className: "bg-red-100 text-red-800 border-red-300",
          });
        }
      } catch (error) {
        toast({
          title: "Error",
          description:
            error instanceof Error ? error.message : "Unknown error occurred",
          className: "bg-red-100 text-red-800 border-red-300",
        });
      }
    });
  };

  return (
    <Button
      type="button"
      onClick={handleDelete}
      variant="destructive"
      size="icon"
      aria-label="Delete user"
      title="Delete user"
      disabled={isPending}
    >
      {isPending ? (
        <Loader2 size={20} className="animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 size={20} aria-hidden="true" />
      )}
    </Button>
  );
};

export default DeleteUserButton;
