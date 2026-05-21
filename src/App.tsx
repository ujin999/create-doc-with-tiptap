import { useState } from "react"

import type {
  DocumentModel
} from "./editor/blocks/document"

import type {
  ParagraphBlock
} from "./editor/blocks/block"

import {
  createPageBlock,
  createParagraphBlock
} from "./editor/blocks/factory"

import { applyOperation } from "./editor/operations"

import { assertExists } from "./editor/operations/utils"

function createInitialDocument(): DocumentModel {
  const document: DocumentModel = {
    id: "doc-1",

    blocks: {},

    rootPageIds: []
  }

  const page = createPageBlock(
    "테스트 페이지"
  )

  applyOperation(document, {
    type: "create_block",

    block: page,

    parentId: null,

    index: 0
  })

  const p1 = createParagraphBlock(
    page.id
  )

  p1.content = [
    {
      type: "text",
      text: "첫 번째 블록"
    }
  ]

  applyOperation(document, {
    type: "create_block",

    block: p1,

    parentId: page.id,

    index: 0
  })

  const p2 = createParagraphBlock(
    page.id
  )

  p2.content = [
    {
      type: "text",
      text: "두 번째 블록"
    }
  ]

  applyOperation(document, {
    type: "create_block",

    block: p2,

    parentId: page.id,

    index: 1
  })

  return document
}

export default function App() {
  const [document, setDocument] =
    useState<DocumentModel>(
      createInitialDocument
    )

  const pageId = assertExists(
    document.rootPageIds[0],
    "Root page not found"
  )

  const page = assertExists(
    document.blocks[pageId],
    "Page not found"
  )

  function rerender(
    nextDocument: DocumentModel
  ) {
    setDocument(nextDocument)
  }

  function updateParagraph(
    blockId: string,
    text: string
  ) {
    const nextDocument =
      structuredClone(document)

    const block = assertExists(
      nextDocument.blocks[
        blockId
      ],
      `Block not found: ${blockId}`
    ) as ParagraphBlock

    block.content = [
      {
        type: "text",
        text
      }
    ]

    rerender(nextDocument)
  }

  function createBelow(
    blockId: string
  ) {
    const nextDocument =
      structuredClone(document)

    const nextPage = assertExists(
      nextDocument.blocks[
        pageId
      ],
      "Page not found"
    )

    const currentIndex =
      nextPage.children.indexOf(
        blockId
      )

    const newBlock =
      createParagraphBlock(
        pageId
      )

    applyOperation(nextDocument, {
      type: "create_block",

      block: newBlock,

      parentId: pageId,

      index: currentIndex + 1
    })

    rerender(nextDocument)
  }

  function moveUp(blockId: string) {
    const nextDocument =
      structuredClone(document)

    const nextPage = assertExists(
      nextDocument.blocks[
        pageId
      ],
      "Page not found"
    )

    const currentIndex =
      nextPage.children.indexOf(
        blockId
      )

    if (currentIndex <= 0) {
      return
    }

    applyOperation(nextDocument, {
      type: "move_block",

      blockId,

      newParentId: pageId,

      index: currentIndex - 1
    })

    rerender(nextDocument)
  }

  function moveDown(
    blockId: string
  ) {
    const nextDocument =
      structuredClone(document)

    const nextPage = assertExists(
      nextDocument.blocks[
        pageId
      ],
      "Page not found"
    )

    const currentIndex =
      nextPage.children.indexOf(
        blockId
      )

    if (
      currentIndex ===
      nextPage.children.length - 1
    ) {
      return
    }

    applyOperation(nextDocument, {
      type: "move_block",

      blockId,

      newParentId: pageId,

      index: currentIndex + 1
    })

    rerender(nextDocument)
  }

  return (
    <div
      style={{
        padding: 40,
        display: "flex",
        flexDirection: "column",
        gap: 12
      }}
    >
      <h1>
        {page.props.title}
      </h1>

      {page.children.map(
        (blockId) => {
          const block =
            document.blocks[
              blockId
            ]

          if (
            !block ||
            block.type !==
              "paragraph"
          ) {
            return null
          }

          const text =
            block.content[0]
              ?.type === "text"
              ? block.content[0]
                  .text
              : ""

          return (
            <div
              key={block.id}
              style={{
                display: "flex",
                alignItems:
                  "center",
                gap: 8
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection:
                    "column"
                }}
              >
                <button
                  onClick={() =>
                    moveUp(
                      block.id
                    )
                  }
                >
                  ↑
                </button>

                <button
                  onClick={() =>
                    moveDown(
                      block.id
                    )
                  }
                >
                  ↓
                </button>
              </div>

              <input
                value={text}
                onChange={(e) =>
                  updateParagraph(
                    block.id,
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key ===
                    "Enter"
                  ) {
                    e.preventDefault()

                    createBelow(
                      block.id
                    )
                  }
                }}
                placeholder="입력하세요"
                style={{
                  flex: 1,
                  padding: 8,
                  fontSize: 16
                }}
              />
            </div>
          )
        }
      )}

      <hr />

      <pre>
        {JSON.stringify(
          document,
          null,
          2
        )}
      </pre>
    </div>
  )
}