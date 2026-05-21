import type { DocumentModel } from "@/editor/blocks/document"

import type {
  CreateBlockOperation
} from "./types"

import { assertExists } from "./utils"
import { insertChild } from "./insertChild"

export function createBlock(
  document: DocumentModel,
  operation: CreateBlockOperation
) {
  const {
    block,
    parentId,
    index
  } = operation

  document.blocks[block.id] = block

  if (parentId === null) {
    document.rootPageIds.splice(index, 0, block.id)

    return
  }

  const parent = assertExists(
    document.blocks[parentId],
    `Parent block not found: ${parentId}`
  )

  insertChild(parent.children, block.id, index)
}