import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

function textContent(node: ReactNode): string {
  return Children.toArray(node).map(child => typeof child === 'string' || typeof child === 'number' ? String(child) : isValidElement<{ children?: ReactNode }>(child) ? textContent(child.props.children) : '').join('');
}

/** Build a server-rendered section index from the document's own headings. */
export function PolicyDocument({ children }: { children: ReactNode }) {
  const sections: { id: string; title: string }[] = [];
  const visit = (nodes: ReactNode): ReactNode => Children.map(nodes, child => {
    if (!isValidElement<{ children?: ReactNode; id?: string }>(child)) return child;
    const content = visit(child.props.children);
    if (child.type === 'h2') {
      const id = `policy-section-${sections.length + 1}`;
      sections.push({ id, title: textContent(child.props.children).trim() });
      return cloneElement(child, { id }, content);
    }
    return child.props.children === undefined ? child : cloneElement(child, {}, content);
  });
  const document = visit(children);
  const index = <ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>;
  return <div className="site-container policy-layout"><aside className="policy-sidebar"><Link href="/faq" className="eyebrow text-accent-dim">Help & information</Link><nav className="policy-index-desktop" aria-label="On this page"><p className="field-label mt-8">On this page</p>{index}</nav><details className="policy-index-mobile"><summary>On this page</summary><nav aria-label="Document sections">{index}</nav></details><Link href="/contact" className="text-link mt-5">A question? <ArrowUpRight size={15} /></Link></aside><article className="policy-document">{document}</article></div>;
}
