interface Node {
  type: string;
  lang?: string | null;
  value?: string;
  name?: string;
  attributes?: Array<{ type: string; name: string; value: string }>;
  children?: Node[];
}

function walk(node: Node): void {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type === 'code' && child.lang === 'mermaid') {
      return {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: child.value ?? '' }],
        children: [],
      };
    }
    walk(child);
    return child;
  });
}

/** Turns fenced `mermaid` blocks into `<Mermaid chart="..." />`. */
export function remarkMermaid() {
  return (tree: Node) => walk(tree);
}
