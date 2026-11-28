"""Build the website's proposal .docx from the research repo's docs/proposal.md, styled like the
previous .docx (used as pandoc's reference document). Rebuild it whenever the proposal changes.

Needs Python with pypandoc_binary and python-docx (for example: python -m venv .docxenv, then
.docxenv/Scripts/pip install pypandoc_binary python-docx). From the folder holding both repos:

    python allomorphlabs.com/scripts/build-docx.py PROPOSAL CURRENT_DOCX OUT_DOCX

with PROPOSAL = unsupervised-grounding/docs/proposal.md, CURRENT_DOCX =
allomorphlabs.com/public/proposals/predicting-the-limits-of-unsupervised-grounding.docx, then copy out.docx over the public file. The header date line below must match the proposal's.
"""
import re, sys, pypandoc, docx
src, ref, out = sys.argv[1:4]
md = open(src, encoding="utf-8").read()
lines = md.split("\n")
# Header: the docx uses its own date line and drops the "also published as a Word document" note.
md = md.replace("25 November 2026 · Shane · second version",
                "Nov 25, 2026 · second version · @Shane")
assert "Nov 25, 2026" in md
md = re.sub(r"\n\*Also published as a Word document.*?\*\n", "\n", md, count=1)
md = md.replace("](alignment-attempts.md)",
                "](https://github.com/allomorphlabs/unsupervised-grounding/blob/main/docs/alignment-attempts.md)")
md = md.replace("](proposal-v1.md)",
                "](https://github.com/allomorphlabs/unsupervised-grounding/blob/main/docs/proposal-v1.md)")
md = md.replace("](literature-review.md)",
                "](https://github.com/allomorphlabs/unsupervised-grounding/blob/main/docs/literature-review.md)")
assert "](alignment-attempts.md" not in md and "](literature-review.md" not in md and "](proposal-v1.md" not in md and "Also published" not in md
pypandoc.convert_text(md, "docx", format="gfm", outputfile=out, extra_args=[f"--reference-doc={ref}"])
d = docx.Document(out)
d.core_properties.title = "Predicting the Limits of Unsupervised Grounding"
d.core_properties.author = "Shane"
d.save(out)
print("ok", len(d.paragraphs), "paragraphs,", len(d.tables), "tables")

# Use the previous document's own styles: Normal body text, ListParagraph lists, TableGrid tables.
import zipfile, shutil, os
tmp = out + ".tmp"
with zipfile.ZipFile(out) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    styles = zin.read("word/styles.xml").decode()
    assert 'w:styleId="TableGrid"' in styles and 'w:styleId="ListParagraph"' in styles
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename == "word/document.xml":
            x = data.decode()
            x = re.sub(r'<w:pStyle w:val="(BodyText|FirstParagraph|Compact)"\s*/>', "", x)
            x = x.replace('<w:tblStyle w:val="Table"', '<w:tblStyle w:val="TableGrid"')
            # list paragraphs: give each <w:pPr> holding a numPr the ListParagraph style
            x = re.sub(r"<w:pPr>(?=(?:(?!</w:pPr>).)*<w:numPr>)", '<w:pPr><w:pStyle w:val="ListParagraph"/>', x, flags=re.S)
            data = x.encode()
        if not item.filename.endswith("/"):
            zout.writestr(item, data)
os.replace(tmp, out)
x = zipfile.ZipFile(out).read("word/document.xml").decode()
print("styles now:", sorted(set(re.findall(r'w:pStyle w:val="([^"]+)"', x))), set(re.findall(r'w:tblStyle w:val="([^"]+)"', x)))
