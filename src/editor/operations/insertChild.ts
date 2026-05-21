import type { BlockId } from "@/editor/blocks/types"

export function insertChild(
  children: BlockId[],
  blocked: BlockId,
  index: number
) {
  children.splice(index, 0, blocked)
}