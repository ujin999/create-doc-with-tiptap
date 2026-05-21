import { describe, expect, it } from "vitest"

import type {
  DocumentModel
} from "@/editor/blocks/document"

import {
  createPageBlock,
  createParagraphBlock
} from "@/editor/blocks/factory"

import { applyOperation } from "@/editor/operations"

import { assertExists } from "@/editor/operations/utils"

describe("moveBlock", () => {
  it("moves block correctly", () => {
    const document: DocumentModel = {
      id: "doc-1",

      blocks: {},

      rootPageIds: []
    }

    const page = createPageBlock("Page")

    applyOperation(document, {
      type: "create_block",

      block: page,

      parentId: null,

      index: 0
    })

    const p1 = createParagraphBlock(
      page.id
    )

    const p2 = createParagraphBlock(
      page.id
    )

    applyOperation(document, {
      type: "create_block",

      block: p1,

      parentId: page.id,

      index: 0
    })

    applyOperation(document, {
      type: "create_block",

      block: p2,

      parentId: page.id,

      index: 1
    })

    applyOperation(document, {
      type: "move_block",

      blockId: p2.id,

      newParentId: page.id,

      index: 0
    })

    const pageBlock = assertExists(
      document.blocks[page.id],
      `Page block not found: ${page.id}`
    )

    expect(pageBlock.children).toEqual([
      p2.id,
      p1.id
    ])

    const movedBlock = assertExists(
      document.blocks[p2.id],
      `Moved block not found: ${p2.id}`
    )

    expect(movedBlock.parentId).toBe(
      page.id
    )
  })
})