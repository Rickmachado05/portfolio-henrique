"""Converte um PDF aprovado em páginas WebP; --manifest-only sincroniza o leitor."""
from pathlib import Path
import argparse
import json
import shutil
import tempfile

root = Path(__file__).resolve().parents[1]
book = root / 'public/livros/impeto'
manifest = book / 'livro.json'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('pdf', nargs='?', type=Path)
parser.add_argument('--manifest-only', action='store_true')
args = parser.parse_args()
if bool(args.pdf) == args.manifest_only:
    parser.error('Informe um PDF ou --manifest-only, mas não ambos.')
config = json.loads(manifest.read_text(encoding='utf-8'))

def sync():
    raw = json.dumps(config, ensure_ascii=False, indent=2)
    manifest.write_text(raw + '\n', encoding='utf-8')
    (book / 'livro.js').write_text('window.LIVRO = ' + raw + ';\n', encoding='utf-8')

if args.manifest_only:
    if config['pages'] < 1 or any(not (book / 'pages' / f'{p:03}.webp').is_file() for p in range(1, config['pages'] + 1)):
        parser.error('O total do manifesto não corresponde às páginas disponíveis.')
    if any(not 1 <= c['page'] <= config['pages'] for c in config['chapters']):
        parser.error('Revise os números de página do sumário.')
    sync()
    print('Manifesto e leitor sincronizados.')
else:
    # pip install pymupdf pillow (necessário apenas para conversão de PDF)
    from PIL import Image
    import fitz
    with fitz.open(args.pdf) as doc:
        if not len(doc):
            parser.error('O PDF não contém páginas.')
        with tempfile.TemporaryDirectory(dir=book) as tmp:
            target = Path(tmp) / 'pages'
            target.mkdir()
            for i, p in enumerate(doc, 1):
                scale = 1500 / p.rect.height
                pix = p.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
                Image.frombytes('RGB', (pix.width, pix.height), pix.samples).save(target / f'{i:03}.webp', 'WEBP', quality=90, method=2)
            if (book / 'pages').exists():
                shutil.rmtree(book / 'pages')
            shutil.move(str(target), str(book / 'pages'))
            shutil.copyfile(book / 'pages/001.webp', root / 'public/images/impeto-capa.webp')
            config['pages'] = len(doc)
            config['chapters'] = [c for c in config['chapters'] if c['page'] <= len(doc)]
            sync()
    print(f"{config['pages']} páginas convertidas; capa e manifesto atualizados. Revise o sumário, a edição, as imagens de destaque e os materiais antes de publicar.")
