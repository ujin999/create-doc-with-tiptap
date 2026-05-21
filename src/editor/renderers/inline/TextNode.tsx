import type { TextNode } from "@/editor/blocks/inline"

interface Props {
  node: TextNode
}

export function TextNode({ node }: Props) {
  let element: React.ReactNode = node.text

  for (const mark of node.marks ?? []) {
    switch (mark.type) {
      case "bold":
        element = <strong>{element}</strong>
        break

      case "italic":
        element = <em>{element}</em>
        break

      case "underline":
        element = <u>{element}</u>
        break

      case "strike":
        element = <s>{element}</s>
        break

      case "code":
        element = <code>{element}</code>
        break

      case "color":
        element = (
          <span style={{ color: mark.value }}>
            {element}
          </span>
        )
        break

      case "link":
        element = (
          <a
            href={mark.href}
            target="_blank"
            rel="noreferrer"
          >
            {element}
          </a>
        )
        break
    }
  }

  return <>{element}</>
}