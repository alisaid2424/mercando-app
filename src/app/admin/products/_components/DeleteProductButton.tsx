"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { confirmDelete } from "@/lib/swal";
import { deleteProduct } from "@/server/actions/product";
import { Loader2, Trash2 } from "lucide-react";

interface DeleteProductButtonProps {
  productId: string;
  onSuccess?: () => void;
}

const DeleteProductButton = ({
  productId,
  onSuccess,
}: DeleteProductButtonProps) => {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (isPending) return;

    startTransition(async () => {
      try {
        const confirmed = await confirmDelete(
          "Delete Product?",
          "Are you sure you want to delete this product?",
        );

        if (!confirmed) return;

        const res = await deleteProduct(productId);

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
      aria-label="Delete product"
      title="Delete product"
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

export default DeleteProductButton;
