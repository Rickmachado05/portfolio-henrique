// Sincroniza a capa oficial nos materiais publicados, preservando a paginação original.
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { PDFDocument, PDFName, PDFString, rgb } = require('pdf-lib');
const root = path.resolve(__dirname, '..');
async function main() {
  const cover = await fs.readFile(path.join(root, 'public/images/impeto-capa-oficial.png'));
  const revision = crypto.createHash('sha256').update(cover).digest('hex');
  const bookPath = path.join(root, 'public/livros/impeto/livro.pdf');
  const original = await fs.readFile(bookPath);
  const doc = await PDFDocument.load(original, { updateMetadata: false });
  const manifest = JSON.parse(await fs.readFile(path.join(root, 'public/livros/impeto/livro.json'), 'utf8'));
  if (doc.getPageCount() !== manifest.pages) throw Error('Total de páginas incompatível com o manifesto.');
  const first = doc.getPage(0), key = PDFName.of('ImpetoCoverRevision');
  const saved = first.node.get(key);
  if (saved instanceof PDFString && saved.decodeText() === revision) {
    console.log('Ímpeto: PDF já contém a capa oficial.');
    return;
  }
  if (first.getRotation().angle % 360 !== 0) throw Error('A capa original possui rotação inesperada.');
  const image = await doc.embedPng(cover);
  const box = first.getCropBox();
  // A capa é uma página exclusivamente ilustrada. Substitui seu conteúdo,
  // mantendo o objeto da página e as referências do restante do documento.
  first.node.set(PDFName.of('Contents'), doc.context.obj([]));
  first.drawRectangle({ x: box.x, y: box.y, width: box.width, height: box.height, color: rgb(1,1,1) });
  const scale = Math.min(box.width / image.width, box.height / image.height);
  const width = image.width * scale, height = image.height * scale;
  first.drawImage(image, { x: box.x + (box.width-width)/2, y: box.y + (box.height-height)/2, width, height });
  first.node.set(key, PDFString.of(revision));
  const updated = await doc.save();
  const check = await PDFDocument.load(updated, { updateMetadata: false });
  if (check.getPageCount() !== manifest.pages || check.getPage(0).node.get(key)?.decodeText() !== revision) throw Error('Falha na verificação do PDF.');
  const temp = bookPath + '.tmp';
  await fs.writeFile(temp, updated);
  await fs.rename(temp, bookPath);
  console.log('Ímpeto: capa oficial incorporada ao PDF; ' + check.getPageCount() + ' páginas preservadas.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
