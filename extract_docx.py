import docx
import json
import sys

doc = docx.Document(r"src/notes/UV-Visible Spectroscopy M.Pharm Exam Notes.docx")

output = []
for i, para in enumerate(doc.paragraphs):
    style = para.style.name if para.style else "Normal"
    text = para.text.strip()
    if text:
        output.append({"i": i, "style": style, "text": text})

# Also extract tables
tables_out = []
for ti, table in enumerate(doc.tables):
    rows = []
    for row in table.rows:
        cells = [cell.text.strip() for cell in row.cells]
        rows.append(cells)
    tables_out.append({"table_index": ti, "rows": rows})

result = {"paragraphs": output, "tables": tables_out}
# Write to a file so we can read it
with open("scratch_docx_extract.json", "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=2)

print(f"Extracted {len(output)} paragraphs and {len(tables_out)} tables")
print("Written to scratch_docx_extract.json")
