# Converts the Watcher text sheet between CSV and Excel (see tools/EDITING.md). Needs openpyxl: pip install openpyxl
# usage: python3 tools/text-sheet-xlsx.py to-xlsx site-text.csv site-text.xlsx | to-csv edited.xlsx edited.csv
import csv,sys
from openpyxl import Workbook,load_workbook
from openpyxl.styles import Font,Alignment,PatternFill
from openpyxl.worksheet.protection import SheetProtection
cmd,a,b=sys.argv[1:4]
if cmd=='to-xlsx':
    rows=list(csv.reader(open(a,encoding='utf-8-sig',newline='')))
    wb=Workbook();rd=wb.active;rd.title='Read me'
    lines=["Watcher site text","",
      "Every title, subtitle and paragraph on the site is a row on the 'Site text' tab.",
      "Edit only the column 'Text (edit this)'. Leave every other column, and the rows' order, as they are.",
      "Use the filter arrows on the header row to find things, for example 'Where' = Claim, or search with Ctrl+F (Cmd+F on a Mac).",
      "",
      "Keep the words in 'Cited phrases (keep these words)' exactly as written in your new text. Each one is tied to a source footnote; if one changes, the site's check flags it and Claude fixes the citation.",
      "Plain text only: no HTML. Curly quotes and dashes are fine. Don't empty a cell to delete text; ask Claude instead.",
      "Never change a claim's status here (shown false, unverified and so on). That's done separately.",
      "",
      "When you're done, upload the file to GitHub (Watcher repository, Add file, Upload files, into an 'edits' folder, choosing 'Create a new branch'), or keep it and tell Claude where it is.",
      "Claude applies only the rows you changed, skips any row whose text changed on the site since this file was made, runs the checks, and opens a pull request for you to review.",
      "",
      "Made from the site as of the latest merge. Hidden columns G and H tell Claude where each row came from; please don't delete them."]
    for i,l in enumerate(lines,1):
        c=rd.cell(row=i,column=1,value=l);c.alignment=Alignment(wrap_text=True,vertical='top')
    rd['A1'].font=Font(bold=True,size=14);rd.column_dimensions['A'].width=110
    ws=wb.create_sheet('Site text')
    for r in rows: ws.append(r)
    widths={'A':13,'B':20,'C':28,'D':16,'E':90,'F':34,'G':20,'H':10}
    for k,w in widths.items(): ws.column_dimensions[k].width=w
    ws.column_dimensions['G'].hidden=True;ws.column_dimensions['H'].hidden=True
    hf=Font(bold=True,color='FFFFFF');fill=PatternFill('solid',fgColor='003747');ed=PatternFill('solid',fgColor='FFF7E0')
    for c in ws[1]: c.font=hf;c.fill=fill;c.alignment=Alignment(wrap_text=True,vertical='top')
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment=Alignment(wrap_text=c.column_letter in 'CEF',vertical='top')
        row[4].fill=ed
    ws.freeze_panes='E2';ws.auto_filter.ref=f"A1:F{ws.max_row}"
    wb.active=1;wb.save(b)
else:
    wb=load_workbook(a,read_only=True);ws=wb['Site text']
    with open(b,'w',encoding='utf-8',newline='') as f:
        w=csv.writer(f)
        for r in ws.iter_rows(values_only=True): w.writerow(['' if v is None else str(v) for v in r])
