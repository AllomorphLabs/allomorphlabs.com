"""Build the website's PDFs of the research proposal and the pre-registration from the research repo's
Markdown (docs/proposal.md, docs/preregistration.md), in the site's document design: pandoc writes a
.docx styled by scripts/reference-style.docx (the proposal's original Word version, kept as the
template), and Word exports it to PDF. Rebuild whenever either document changes.

Needs Windows with Microsoft Word, and Python with pypandoc_binary and python-docx (for example:
python -m venv .docxenv, then .docxenv/Scripts/pip install pypandoc_binary python-docx). From the
folder holding both repos:

    python allomorphlabs.com/scripts/build-pdf.py unsupervised-grounding/docs/proposal.md \\
        allomorphlabs.com/public/proposals/predicting-the-limits-of-unsupervised-grounding.pdf
    python allomorphlabs.com/scripts/build-pdf.py unsupervised-grounding/docs/preregistration.md \\
        allomorphlabs.com/public/proposals/predicting-the-limits-of-unsupervised-grounding-preregistration.pdf \\
        12231db6ff2b6f18ef94f9a288cbd88cbc16a28b

The pre-registration's links are pinned to the commit it was registered with (the third argument).

The PDF keeps each document's own header: the title, the author and affiliation, the document type
and date, and its one-line note.
"""

import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

import docx
import pypandoc
from docx.enum.text import WD_ALIGN_PARAGRAPH

REF = Path(__file__).with_name("reference-style.docx")
# Cambria: a serif that matches Word's equations, which are set in Cambria Math
SERIF = "Cambria"
src, out_pdf = Path(sys.argv[1]), Path(sys.argv[2]).resolve()
# (optional) a commit: links to the repo's files show them as at that commit, not as on main. For a
# frozen document (the registered pre-registration), so its links can't drift as main changes.
ref = sys.argv[3] if len(sys.argv) > 3 else "main"
REPO = f"https://github.com/allomorphlabs/unsupervised-grounding/blob/{ref}/docs"
md = src.read_text(encoding="utf-8")
title = re.search(r"^# (.+)$", md, re.M).group(1).strip()

# Header: the document's own byline and document line, as written ("Shane Armstrong, Allomorph Labs";
# "Research proposal · 8 December 2026"); checked so a changed header is noticed.
assert re.search(
    r"\*\*Shane Armstrong\*\*, Allomorph Labs\n\n(?:Research proposal|Pre-registration) · "
    r"\d{1,2} \w+ \d{4}",
    md,
), "the document's header changed: check build-pdf.py's PDF still reads well"

# Links to the repo's own files become absolute; the literature review links to the site's copy, and
# the pre-registration to its registration on OSF (the registered version, not the repo's latest).
md = md.replace("](literature-review.md)", "](https://allomorphlabs.com/research/unsupervised-grounding/literature/)")
md = md.replace("](preregistration.md)", "](https://osf.io/39xfh/)")
md = re.sub(r"\]\(((?:alignment-attempts|proposal|preregistration|proposal-v1|technical-decisions)\.md)",
            rf"]({REPO}/\1", md)  # fmt: skip
assert not re.search(r"\]\((?!https?://|#)[^)]*\.md", md), "a relative link to a repo file is left"

with tempfile.TemporaryDirectory() as tmpdir:
    out = os.path.join(tmpdir, "doc.docx")
    # (gfm+tex_math_dollars: $...$ and $$...$$ become Word equations)
    pypandoc.convert_text(md, "docx", format="gfm+tex_math_dollars", outputfile=out,
                          extra_args=[f"--reference-doc={REF}"])  # fmt: skip
    d = docx.Document(out)
    d.core_properties.title = title
    d.core_properties.author = "Shane Armstrong"
    d.save(out)
    print("ok", len(d.paragraphs), "paragraphs,", len(d.tables), "tables")

    # The template's own styles: Normal body text, ListParagraph lists, TableGrid tables.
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
                # list paragraphs: each <w:pPr> holding a numPr gets the ListParagraph style
                x = re.sub(r"<w:pPr>(?=(?:(?!</w:pPr>).)*<w:numPr>)",
                           '<w:pPr><w:pStyle w:val="ListParagraph"/>', x, flags=re.S)  # fmt: skip
                data = x.encode()
            elif item.filename == "word/styles.xml":  # a serif face for every style the template set
                data = data.decode().replace('"Calibri"', f'"{SERIF}"').encode()
            elif item.filename == "word/theme/theme1.xml":  # and for anything left to the theme
                data = re.sub(rb'(<a:(?:major|minor)Font>\s*<a:latin typeface=")[^"]+', rb"\g<1>" + SERIF.encode(), data)
            if not item.filename.endswith("/"):
                zout.writestr(item, data)
    os.replace(tmp, out)

    # The front matter centred: the title, the author and affiliation, the document type and date.
    d = docx.Document(out)
    for p in d.paragraphs[:3]:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    d.save(out)

    # Word exports the PDF (the design as Word lays it out, equations included)
    ps = (
        "$w = New-Object -ComObject Word.Application; $w.Visible = $false; "
        f"try {{ $d = $w.Documents.Open('{out}', $false, $true); "
        f"$d.SaveAs2('{out_pdf}', 17); 'pages: ' + $d.ComputeStatistics(2); $d.Close($false) }} "
        "finally { $w.Quit() }"
    )
    r = subprocess.run(["powershell", "-NoProfile", "-Command", ps], capture_output=True, text=True)
    if r.returncode != 0 or not out_pdf.exists():
        sys.exit(f"Word's PDF export failed: {r.stderr.strip()}")
    print(r.stdout.strip(), "->", out_pdf)
