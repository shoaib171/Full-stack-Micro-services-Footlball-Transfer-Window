import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { FaDollarSign } from "react-icons/fa";
import { Player } from "@/lib/api";

interface ListingDialogProps {
  open: boolean;
  player: Player | null;
  price: string;
  onPriceChange: (price: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ListingDialog = ({ open, player, price, onPriceChange, onConfirm, onCancel }: ListingDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>List {player?.name} for Sale</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <FaDollarSign className="text-primary" />
              Asking Price
            </label>
            <Input
              type="number"
              placeholder="Enter price..."
              value={price}
              onChange={(e) => onPriceChange(e.target.value)}
              className="border-2 focus:border-primary"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Note: Buyers will pay 95% of the asking price.
          </p>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>
            Confirm Listing
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
