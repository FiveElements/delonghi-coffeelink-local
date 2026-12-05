"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/ui/cn"

/**
 * `value` est extraite pour calculer la position de l'indicateur, et elle doit AUSSI repartir
 * vers `Root` : sans elle, Radix se croit indéterminé — pas d'`aria-valuenow`, `data-state`
 * à `indeterminate` — alors que la barre affiche une valeur. Et sous `prefers-reduced-motion`
 * la barre saute à l'étape au lieu d'y glisser (voir le bloc de réduction de `globals.css`).
 */
function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className
      )}
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full w-full flex-1 bg-primary transition-all motion-reduce:transition-none"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
