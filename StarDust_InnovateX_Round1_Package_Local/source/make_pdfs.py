"""Build the research-pack PDF (from Markdown) and the one-page quick revision sheet."""
import re
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Calibri covers ₹, Δ, √ and arrows; fall back to Helvetica if unavailable
try:
    pdfmetrics.registerFont(TTFont("Cal", r"C:\Windows\Fonts\calibri.ttf"))
    pdfmetrics.registerFont(TTFont("CalB", r"C:\Windows\Fonts\calibrib.ttf"))
    from reportlab.pdfbase.pdfmetrics import registerFontFamily
    registerFontFamily("Cal", normal="Cal", bold="CalB", italic="Cal", boldItalic="CalB")
    F, FB = "Cal", "CalB"
except Exception:
    F, FB = "Helvetica", "Helvetica-Bold"

NAVY, TEAL, ORANGE = colors.HexColor("#0B2545"), colors.HexColor("#0E7C86"), colors.HexColor("#D9661F")
ss = getSampleStyleSheet()
body = ParagraphStyle("b", parent=ss["Normal"], fontName=F, fontSize=10, leading=13, textColor=NAVY)
h1 = ParagraphStyle("h1", parent=body, fontName=FB, fontSize=18, leading=22, spaceAfter=6)
h2 = ParagraphStyle("h2", parent=body, fontName=FB, fontSize=13, leading=16, textColor=TEAL, spaceBefore=8, spaceAfter=3)
h3 = ParagraphStyle("h3", parent=body, fontName=FB, fontSize=11, leading=14, spaceBefore=5)
bullet = ParagraphStyle("bl", parent=body, leftIndent=12, bulletIndent=2)


def inline(t):
    t = t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"`(.+?)`", r"\1", t)
    return t


def md_to_story(path):
    story, table = [], []
    def flush():
        if table:
            rows = [[Paragraph(inline(c.strip()), body) for c in r] for r in table if not re.match(r"^\s*\|?\s*-", "|".join(r))]
            t = Table(rows, repeatRows=1)
            t.setStyle(TableStyle([("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#C9D3DE")), ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#DDF1F2")), ("VALIGN", (0, 0), (-1, -1), "TOP")]))
            story.append(t); story.append(Spacer(1, 6)); table.clear()
    for line in open(path, encoding="utf-8"):
        line = line.rstrip("\n")
        if line.startswith("|"):
            table.append([c for c in line.strip().strip("|").split("|")]); continue
        flush()
        if line.startswith("# "): story.append(Paragraph(inline(line[2:]), h1))
        elif line.startswith("## "): story.append(Paragraph(inline(line[3:]), h2))
        elif line.startswith("### "): story.append(Paragraph(inline(line[4:]), h3))
        elif re.match(r"^\s*(- |\d+\. )", line): story.append(Paragraph(inline(re.sub(r"^\s*(- |\d+\. )", "", line)), bullet, bulletText="•"))
        elif line.strip(): story.append(Paragraph(inline(line), body))
        else: story.append(Spacer(1, 4))
    flush()
    return story


def research_pack():
    doc = SimpleDocTemplate("../StarDust_Research_and_Reading_Pack.pdf", pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm, topMargin=1.8 * cm, bottomMargin=1.8 * cm, title="StarDust Research and Reading Pack")
    doc.build(md_to_story("../StarDust_Research_and_Reading_Pack.md"))


def quick_revision():
    small = ParagraphStyle("s", parent=body, fontSize=11.3, leading=14.6)
    hd = ParagraphStyle("hd", parent=small, fontName=FB, fontSize=13, textColor=TEAL, spaceBefore=7)
    P = lambda t, st=small: Paragraph(t, st)
    left = [
        P("<b>One line:</b> StarDust is a proposed sensing retrofit for existing drainage trash booms: upstream/downstream water elevation + one mooring-line tension + validity checks → an inspection request for a human crew."),
        P("Core story", hd),
        P("1. Mumbai already pays for booms (since Jul 2022; ₹14.5 cr 2-yr O&amp;M, Jul 2026). 2. Timing the clearing is the weak link. 3. All sensors exist; our contribution is the tested decision. 4. ESP32 logic: validity → envelope → baseline + persistence. 5. ₹9,950 rig compares level-only vs tension-only vs combined. 6. Scale only what the evidence earns."),
        P("Formulas", hd),
        P("h = z − d &nbsp;|&nbsp; Δh = h_up − h_down &nbsp;|&nbsp; T[N] = k(raw − zero) &nbsp;|&nbsp; u(Δh) ≈ √(u_A² + u_B²)<br/>Example: 2.00−0.80 = 1.20; 2.10−1.00 = 1.10; Δh = 0.10 m (raw diff −0.20 is wrong)"),
        P("States", hd),
        P("NORMAL · WATCH (one signal) · INSPECTION REQUEST (both valid, sustained) · UNCERTAIN (outside calibrated range) · FAULT (bad data). Independent high-water / high-load limits always live."),
        P("Test", hd),
        P("A clean · B debris · C flow change · D backwater · E fault + recovery. 3×2×2×5 = 60 runs. Metrics: FP rate, miss rate, delay, uncertain rate, valid-data fraction. Gate A measurable; Gate B combined beats both."),
        P("Budget", hd),
        P("3,400 + 1,800 + 1,700 + 650 + 350 + 450 + 300 = 8,650; +15% = 1,297.50 → 9,947.50 ≈ ₹9,950. Planning allowances, not quotes or field price."),
    ]
    right = [
        P("Never say", hd),
        P("prevents floods · accurate / proven / results · world-first · BMC partner · measures plastic weight · AI · site confirmed"),
        P("Limitations", hd),
        P("Small head across a floating boom · tides/backwater · foam/spray · datum movement · load-cell drift · slack mooring · structural load path · corrosion/theft · no agreed operator · tabletop ≠ monsoon"),
        P("Hardest questions → first sentence", hd),
        P("<b>What's new?</b> Not the sensors; the tested decision method.<br/><b>Results?</b> None yet; Round 1 is concept; slide 6 is the plan.<br/><b>Debris vs flow?</b> Not certain; both signals + run C; disagreement → WATCH/UNCERTAIN.<br/><b>No improvement?</b> We report it and recommend the simpler method.<br/><b>Why pay vs manual?</b> Maybe not for staffed sites; multi-site operators with limited crews.<br/><b>Site confirmed?</b> No; Malad catchment candidate.<br/><b>Floods?</b> No claim.<br/><b>Attribution?</b> Baseline period, independent weighing, disposal log."),
        P("Confirm before the event", hd),
        P("Zonal date/venue · abstract required + word limit (brief conflicts) · file format · team details on slide 1 · 3 file copies."),
    ]
    doc = SimpleDocTemplate("../StarDust_One_Page_Quick_Revision.pdf", pagesize=A4, leftMargin=1.2 * cm, rightMargin=1.2 * cm, topMargin=1.1 * cm, bottomMargin=1 * cm, title="StarDust Quick Revision")
    t = Table([[left, right]], colWidths=[9.6 * cm, 9.0 * cm])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LINEBEFORE", (1, 0), (1, 0), 0.5, colors.HexColor("#C9D3DE")), ("LEFTPADDING", (1, 0), (1, 0), 10)]))
    doc.build([Paragraph("StarDust · InnovateX Round 1 · Quick revision", ParagraphStyle("t", parent=h1, fontSize=15)), t])


research_pack()
quick_revision()
print("pdfs built")
