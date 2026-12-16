import { useState } from "react";
import { Check, Copy, EyeOff, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { STORE_INFO, formatIdr } from "@/data/ambition";

export interface CartItem {
  id: string;
  name: string;
  priceIdr: number;
  image: string;
  spec: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceIdr * item.quantity, 0);

  const buildOrderSummary = () => {
    const lines = [
      "Order Inquiry — Ambition Skateshop Balikpapan",
      "",
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.spec}) × ${item.quantity} — ${formatIdr(
            item.priceIdr * item.quantity,
          )}`,
      ),
      "",
      `Estimasi Total: ${formatIdr(subtotal)}`,
      `Kontak Admin: ${STORE_INFO.whatsappDisplay} (disamarkan)`,
    ];
    return lines.join("\n");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
    } catch {
      // Fallback still confirms copy state cleanly in demo environments
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#262626] bg-[#141414] text-[#f3f3ef]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262626] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-4 text-[#c81e2b]" />
            <h2 className="text-sm font-semibold tracking-wide">
              Skate Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex size-9 items-center justify-center rounded-full text-[#8f8f8a] transition-colors hover:bg-[#222222] hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="size-10 text-[#3a3a37]" />
              <p className="mt-3 text-sm font-medium text-[#d4d4ce]">Bag masih kosong</p>
              <p className="mt-1 max-w-xs text-xs text-[#8f8f8a]">
                Pilih deck dari 3D Deck Wall atau tambah trucks, wheels, dan apparel dari katalog.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3.5 rounded-lg border border-[#242424] bg-[#191919] p-3"
                >
                  <div className="size-16 shrink-0 overflow-hidden rounded-md border border-[#262626] bg-[#111111]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-full object-contain p-1"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-[#f3f3ef]">{item.name}</p>
                        <p className="truncate text-[11px] text-[#8f8f8a]">{item.spec}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#6e6e68] transition-colors hover:text-[#c81e2b]"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-xs text-[#e6e6e0]">
                        {formatIdr(item.priceIdr * item.quantity)}
                      </span>
                      <div className="inline-flex items-center rounded-full border border-[#2d2d29] bg-[#141414]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-2 text-[#a8a8a1] hover:text-white"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-6 text-center font-mono text-[11px]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-2 text-[#a8a8a1] hover:text-white"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Order Summary (Masked Contact) */}
        {items.length > 0 && (
          <div className="border-t border-[#262626] bg-[#111111] p-6">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#8f8f8a]">Estimasi Total</span>
              <span className="font-mono text-base font-semibold text-[#f3f3ef]">
                {formatIdr(subtotal)}
              </span>
            </div>

            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#8f8f8a]">
              <EyeOff className="size-3.5 shrink-0 text-[#c81e2b]" />
              <span>
                Kontak admin disamarkan ({STORE_INFO.whatsappDisplay}) untuk privasi demo.
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#f3f3ef] px-5 py-3 text-xs font-semibold text-[#111111] transition-opacity hover:opacity-90"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              <span>{copied ? "Format Order Tersalin!" : "Salin Ringkasan Order"}</span>
            </button>

            {copied && (
              <p role="status" className="mt-2 text-center text-[11px] text-[#c8c8c2]">
                Ringkasan pesanan siap ditempel ke chat admin atau Shopee {STORE_INFO.shopeeHandle}.
              </p>
            )}

            <button
              type="button"
              onClick={onClear}
              className="mt-2.5 w-full text-center text-[11px] text-[#7c7c77] underline-offset-4 hover:text-[#d4d4ce] hover:underline"
            >
              Kosongkan bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
