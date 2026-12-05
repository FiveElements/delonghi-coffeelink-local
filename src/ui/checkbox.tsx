"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/ui/cn"

/**
 * **16 px de dessin, 44 px de cible au doigt.** La case garde la taille de la CLI — c'est la
 * taille d'un glyphe à côté de son libellé — mais au doigt (`tactile:`) un `::after` centré de
 * 44 × 44 étend la zone qui reçoit l'appui, sans rien peindre. Le pseudo-élément appartient au
 * `<button>` de Radix : un appui dessus EST un appui sur la case.
 *
 * Le focus porte un contour transparent en plus de l'anneau : l'anneau est une `box-shadow`, que
 * les couleurs forcées effacent ; le contour, lui, y prend la couleur système.
 */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-transparent disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary",
        "tactile:after:absolute tactile:after:top-1/2 tactile:after:left-1/2 tactile:after:size-11 tactile:after:-translate-x-1/2 tactile:after:-translate-y-1/2",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
