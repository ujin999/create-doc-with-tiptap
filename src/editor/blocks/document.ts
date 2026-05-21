import type { Block } from "./block"
import type { BlockId } from "./types"

export interface DocumentModel {
  id: string

  blocks: Record<BlockId, Block>

  rootPageIds: BlockId[]
}