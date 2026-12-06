import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "./i18n";
import almaty from "@/assets/almaty-race-bib.webp.asset.json";
import medal from "@/assets/running-finish-medal.webp.asset.json";
import dostar from "@/assets/dostar-race-bib.webp.asset.json";
import turkistan from "@/assets/turkistan-race.webp.asset.json";
import mountain from "@/assets/mountain-running.webp.asset.json";

const photos = [almaty, medal, dostar, turkistan, mountain];

export function SportGallery() {
  const { t } = useLang();
  const s = t.sport;
  const [selected, setSelected] = useState<number | null>(null);
  const photo = selected === null ? undefined : photos[selected];
  const changePhoto = (direction: number) => setSelected((current) => current === null ? null : (current + direction + photos.length) % photos.length);

  return (
    <DialogPrimitive.Root open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
      <div className="grid grid-cols-2 gap-4">
        {photos.map((asset, i) => (
          <figure key={asset.asset_id} className={i === 1 ? "col-span-2" : ""}>
            <Button variant="ghost" aria-label={`${s.preview}: ${s.photos[i]}`} onClick={() => setSelected(i)} className="group relative block h-auto w-full overflow-hidden rounded-none p-0">
              <img src={asset.url} alt={s.photos[i]} width={1440} height={1920} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]" />
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-background text-foreground"><Maximize2 /></span>
            </Button>
            <figcaption className="mt-2 flex gap-3 font-mono text-[11px] text-muted-foreground"><span>{String(i + 1).padStart(2, "0")}</span><span>{s.photos[i]}</span></figcaption>
          </figure>
        ))}
      </div>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-ink/95" />
        <DialogPrimitive.Content aria-describedby="sport-photo-description" className="fixed inset-0 z-[61] flex flex-col items-center justify-center gap-4 p-4 text-ink-foreground outline-none md:p-8" onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); changePhoto(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); changePhoto(1); }
        }}>
          <DialogPrimitive.Title className="sr-only">{s.gallery}</DialogPrimitive.Title>
          <DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label={s.close} title={s.close} className="absolute right-4 top-4 z-10 rounded-none bg-ink text-ink-foreground"><X /></Button></DialogPrimitive.Close>
          {photo && <img src={photo.url} alt={s.photos[selected ?? 0]} width={1440} height={1920} className="min-h-0 max-h-[calc(100dvh-9rem)] w-auto max-w-full object-contain" />}
          <div className="flex w-full max-w-lg items-center justify-between gap-4">
            <Button variant="ghost" size="icon" aria-label={s.previous} title={s.previous} onClick={() => changePhoto(-1)} className="shrink-0 rounded-none"><ArrowLeft /></Button>
            <DialogPrimitive.Description id="sport-photo-description" className="text-center font-mono text-xs">{s.photos[selected ?? 0]}<span className="mt-2 block text-ink-muted">{(selected ?? 0) + 1} / {photos.length}</span></DialogPrimitive.Description>
            <Button variant="ghost" size="icon" aria-label={s.next} title={s.next} onClick={() => changePhoto(1)} className="shrink-0 rounded-none"><ArrowRight /></Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}