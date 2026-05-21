import type { BlockId } from "@/editor/blocks/types"

export function removeChild(
  children: BlockId[],
  blocked: BlockId
) {
  const index = children.indexOf(blocked)

  if (index >= 0) {
    children.splice(index, 1)
  }
}