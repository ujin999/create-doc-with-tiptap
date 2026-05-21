import type { Block } from "@/editor/blocks/block"
import type { BlockId } from "@/editor/blocks/types"

export interface CreateBlockOperation {
  type: "create_block"

  block: Block

  parentId: BlockId | null

  index: number
}

export interface DeleteBlockOperation {
  type: "delete_block"

  blockId: BlockId
}

export interface MoveBlockOperation {
  type: "move_block"

  blockId: BlockId

  newParentId: BlockId | null

  index: number
}

export type Operation =
  | CreateBlockOperation
  | DeleteBlockOperation
  | MoveBlockOperation
