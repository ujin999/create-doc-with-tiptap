import type { BlockId } from "@/editor/blocks/types"

export function assertExists<T>(
  value: T | undefined,
  message: string
): T {
  if (!value) {
    throw new Error(message)
  }

  return value
}

export function removeFromArray(
  array: BlockId[],
  value: BlockId
) {
  const index = array.indexOf(value)

  if (index >= 0) {
    array.splice(index, 1)
  }
}