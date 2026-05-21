import type { DocumentModel } from "@/editor/blocks/document"

import type { Operation } from "./types"

import { createBlock } from "./createBlock"
import { moveBlock } from "./moveBlock"
import { deleteBlock } from "./deleteBlock"

export function applyOperation(
  document: DocumentModel,
  operation: Operation
) {
  switch (operation.type) {
    case "create_block":
      createBlock(document, operation)
      return

    case "move_block":
      moveBlock(document, operation)
      return

    case "delete_block":
      deleteBlock(document, operation)
      return
  }
}