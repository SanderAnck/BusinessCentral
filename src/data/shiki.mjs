import al from '../grammars/al.tmLanguage.mjs';

// Gedeelde Shiki-instellingen voor alle codeblokken.
export const shikiThemes = { light: 'light-plus', dark: 'dark-plus' };
export const shikiLangs = [al];

/**
 * Transformer voor de meta-string van een codeblok:
 *   ```al title="HelloWorld.al" mark=3,5
 * - title: bestandsnaam boven het blok
 * - mark: regelnummers die een tikbare, genummerde marker krijgen.
 *   De uitleg staat in <AnnotatedCode notes={[...]}> rond het blok.
 */
export const metaTransformer = {
  name: 'ala-meta',
  pre(node) {
    const raw = this.options.meta?.__raw ?? '';
    const title = raw.match(/title="([^"]+)"/)?.[1];
    if (title) node.properties['data-title'] = title;
    if (/mark=/.test(raw)) node.properties.class = (node.properties.class ?? '') + ' has-markers';
    node.properties['data-lang'] = this.options.lang;
  },
  line(node, line) {
    const raw = this.options.meta?.__raw ?? '';
    const mark = raw.match(/mark=([\d,]+)/)?.[1];
    if (!mark) return;
    const lines = mark.split(',').map(Number);
    const idx = lines.indexOf(line);
    if (idx === -1) return;
    node.properties.class = (node.properties.class ?? '') + ' has-marker';
    node.children.unshift({
      type: 'element',
      tagName: 'button',
      properties: { type: 'button', class: 'code-marker', 'data-note': String(idx), 'aria-label': `Uitleg ${idx + 1}` },
      children: [{ type: 'text', value: String(idx + 1) }],
    });
  },
};
