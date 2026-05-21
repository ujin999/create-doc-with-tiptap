import type { DocumentModel } from "@/editor/blocks/document"

import type {
  DeleteBlockOperation
} from "./types"

import { assertExists } from "./utils"
import { removeChild } from "./removeChild"

export function deleteBlock(
  document: DocumentModel,
  operation: DeleteBlockOperation
) {
  const { blockId } = operation

  const block = assertExists(
    document.blocks[blockId],
    `Block not found: ${blockId}`
  )

  if (block.parentId === null) {
    removeChild(document.rootPageIds, blockId)
  } else {
    const parent = assertExists(
      document.blocks[block.parentId],
      `Parent block not found: ${block.parentId}`
    )

    removeChild(parent.children, blockId)
  }

  delete document.blocks[blockId]
}