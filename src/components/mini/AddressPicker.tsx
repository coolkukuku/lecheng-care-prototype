import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomSheet } from "@/components/mini/SharedUI";
import { getCities, PROVINCES } from "@/data/regions";

export function AddressPicker({
  province,
  city,
  onClose,
  onSelect,
}: {
  province: string;
  city: string;
  onClose: () => void;
  onSelect: (province: string, city: string) => void;
}) {
  const [selectedProvince, setSelectedProvince] = useState(province);

  return (
    <BottomSheet open onClose={onClose} title="选择省市">
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border-y border-border">
        <section aria-label="省份" className="min-w-0 border-r border-border bg-muted">
          <h4 className="border-b border-border px-3 py-2 text-[14px] font-semibold text-muted-foreground">省份</h4>
          <div className="no-scrollbar h-[320px] overflow-y-auto">
            {PROVINCES.map((item) => (
              <Button
                key={item}
                variant="ghost"
                aria-pressed={selectedProvince === item}
                onClick={() => setSelectedProvince(item)}
                className={`h-auto min-h-12 w-full justify-start whitespace-normal rounded-none px-3 py-3 text-left text-[15px] ${
                  selectedProvince === item ? "bg-card font-semibold text-primary" : "text-ink"
                }`}
              >
                {item}
              </Button>
            ))}
          </div>
        </section>
        <section aria-label="城市" className="min-w-0 bg-card">
          <h4 className="border-b border-border px-3 py-2 text-[14px] font-semibold text-muted-foreground">城市</h4>
          <div className="no-scrollbar h-[320px] overflow-y-auto">
            {getCities(selectedProvince).map((item) => (
              <Button
                key={item}
                variant="ghost"
                aria-pressed={province === selectedProvince && city === item}
                onClick={() => onSelect(selectedProvince, item)}
                className={`h-auto min-h-12 w-full justify-between whitespace-normal rounded-none px-3 py-3 text-left text-[15px] ${
                  province === selectedProvince && city === item ? "bg-teal-soft font-semibold text-primary" : "text-ink"
                }`}
              >
                <span className="min-w-0">{item}</span>
                {province === selectedProvince && city === item && <Check className="shrink-0" />}
              </Button>
            ))}
          </div>
        </section>
      </div>
    </BottomSheet>
  );
}