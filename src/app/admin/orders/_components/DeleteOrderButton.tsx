"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { confirmDelete } from "@/lib/swal";
import { deleteOrder } from "@/server/actions/order";
import { Loader2, Trash2 } from "lucide-react";

interface DeleteOrderButtonProps {
  orderId: string;
  onSuccess?: () => void;
}

const DeleteOrderButton = ({ orderId, onSuccess }: DeleteOrderButtonProps) => {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (isPending) return;

    startTransition(async () => {
      try {
        const confirmed = await confirmDelete(
          "Delete Order?",
          "Are you sure you want to delete this order?",
        );

        if (!confirmed) return;

        const res = await deleteOrder(orderId);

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
      aria-label="Delete order"
      title="Delete order"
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

export default DeleteOrderButton;
