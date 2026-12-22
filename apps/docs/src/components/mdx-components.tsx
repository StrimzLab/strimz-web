import defaultMdxComponents from 'fumadocs-ui/mdx'
import { Callout } from 'fumadocs-ui/components/callout'
import { Card, Cards } from 'fumadocs-ui/components/card'
import { Step, Steps } from 'fumadocs-ui/components/steps'
import { Tab, Tabs } from 'fumadocs-ui/components/tabs'
import { File, Files, Folder } from 'fumadocs-ui/components/files'
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion'
import { TypeTable } from 'fumadocs-ui/components/type-table'
import type { MDXComponents } from 'mdx/types'
import { BookDemo } from './book-demo'

/**
 * Resolves the MDX component set used inside docs pages. Surfaces the
 * full Fumadocs component library by default so authors can drop in
 * `<Cards>`, `<Callout>`, `<Steps>`, `<Tabs>`, `<Files>`, `<Accordions>`,
 * `<TypeTable>` without per-page imports.
 */
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Callout,
    Card,
    Cards,
    Step,
    Steps,
    Tab,
    Tabs,
    File,
    Files,
    Folder,
    Accordion,
    Accordions,
    TypeTable,
    BookDemo,
    ...components,
  }
}
