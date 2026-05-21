import type { DocumentModel } from "@/editor/blocks/document"

import type {
  MoveBlockOperation
} from "./types"

import { assertExists } from "./utils"
import { removeChild } from "./removeChild"
import { insertChild } from "./insertChild"

export function moveBlock(
  document: DocumentModel,
  operation: MoveBlockOperation
) {
  const {
    blockId,
    newParentId,
    index
  } = operation

  const block = assertExists(
    document.blocks[blockId],
    `Block not found: ${blockId}`
  )

  const oldParentId = block.parentId

  if (oldParentId === null) {
    removeChild(document.rootPageIds, blockId)
  } else {
    const oldParent = assertExists(
      document.blocks[oldParentId],
      `Old parent not found: ${oldParentId}`
    )

    removeChild(oldParent.children, blockId)
  }

  if (newParentId === null) {
    insertChild(document.rootPageIds, blockId, index)
  } else {
    const newParent = assertExists(
      document.blocks[newParentId],
      `New parent not found: ${newParentId}`
    )

    insertChild(newParent.children, blockId, index)
  }

  block.parentId = newParentId

  block.meta.updatedAt = Date.now()
}