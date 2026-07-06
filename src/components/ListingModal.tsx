import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { HandCoins, Send, CheckCircle2, Info } from "lucide-react";
import { type Listing } from "@/data/listings";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

interface ListingModalProps {
  listing: Listing | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ListingModal({ listing, open, onOpenChange }: ListingModalProps) {
  if (!listing) return null;

  const TELEGRAM = "https://t.me/essex_jackson";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl overflow-hidden p-0 sm:rounded-3xl">
        <ScrollArea className="max-h-[90vh] [&>[data-radix-scroll-area-viewport]]:p-0">
          <div className="relative w-full bg-muted">
            <Carousel className="w-full">
              <CarouselContent>
                {listing.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-video w-full">
                      <img
                        src={image}
                        alt={`${listing.title} - Image ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>

            <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
              <Badge variant="default" className="w-fit shadow-lg backdrop-blur-md">
                {listing.status}
              </Badge>
              <Badge
                variant="secondary"
                className="w-fit bg-background/95 text-base font-bold text-foreground shadow-lg backdrop-blur-md"
              >
                ${listing.price.toLocaleString()}
              </Badge>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <DialogHeader>
              <div className="text-xs font-bold uppercase tracking-widest text-accent">
                {listing.year} {listing.manufacturer}
              </div>
              <DialogTitle className="text-2xl font-bold sm:text-3xl">
                {listing.title}
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">
                {listing.tagline}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <div className="md:col-span-2">
                <h3 className="font-semibold text-foreground">Condition & Details</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {listing.description}
                </p>

                <h3 className="mt-6 font-semibold text-foreground">Key Highlights</h3>
                <ul className="mt-3 space-y-2">
                  {listing.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-border bg-muted/30 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Asking Price
                  </div>
                  <div className="mt-1 text-2xl font-bold text-primary">
                    ${listing.price.toLocaleString()}
                  </div>

                  <Separator className="my-3" />

                  <div className="flex items-center gap-2 text-[11px] leading-tight text-muted-foreground italic">
                    <Info className="h-3.5 w-3.5 shrink-0" />
                    Flat ${listing.inspectionFee} inspection fee applies to all viewings.
                  </div>
                </div>

                <div className="space-y-3">
                  <a href={TELEGRAM} target="_blank" rel="noreferrer" className="block w-full">
                    <Button className="w-full gap-2 py-6 text-base font-semibold shadow-lg">
                      <Send className="h-5 w-5" /> Message on Telegram
                    </Button>
                  </a>
                  <p className="text-center text-[10px] text-muted-foreground">
                    Usually responds within 2 hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}