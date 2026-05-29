const fs = require('fs');
const path = require('path');

const type = process.argv[2];   // component | page | service
const name = process.argv[3];

if (!type || !name) {
	console.log('❌ Uso: npm run gen component my-button');
	process.exit(1);
}

const baseDirs = {
	component: 'src/components',
	page: 'src/pages',
	service: 'src/services',
};

const baseDir = baseDirs[type];

if (!baseDir) {
	console.log(`❌ Tipo no válido: ${type}`);
	console.log('✔️ Usa: component | page | service');
	process.exit(1);
}

const targetDir = path.join(__dirname, `../${baseDir}/${name}`);

const className = name
	.split('-')
	.map(p => p[0].toUpperCase() + p.slice(1))
	.join('');

const tsFile = path.join(targetDir, `${name}.ts`);
const scssFile = path.join(targetDir, `${name}.scss`);

fs.mkdirSync(targetDir, { recursive: true });

// SCSS base
fs.writeFileSync(
	scssFile,
	`:host {
  display: block;
}
`
);

// TEMPLATE TS según tipo
let tsTemplate = '';

if (type === 'component') {
	tsTemplate = `
import { LitElement, html, css, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import styles from './${name}.scss';

@customElement('app-${name}')
export class ${className} extends LitElement {
	
render() {
    return html\`
	<p>${name} component 🚀</p>
    \`;
	}
	static styles = css\`
	\${unsafeCSS(styles)}
  \`;
  }
  `;
}

if (type === 'page') {
	tsTemplate = `
import { LitElement, css, html, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import styles from './${name}.scss';

@customElement('${name}-page')
export class ${className}Page extends LitElement {

  render() {
    return html\`
      <h1>${name} page 📄</h1>
    \`;
  }

  static styles = css\`
    \${unsafeCSS(styles)}
  \`;
}
`;
}

if (type === 'service') {
	tsTemplate = `
export class ${className}Service {

  constructor() {}

  getData() {
    return [];
  }
}
`;
}

fs.writeFileSync(tsFile, tsTemplate.trim());

console.log(`✅ ${type} creado en: ${targetDir}`);