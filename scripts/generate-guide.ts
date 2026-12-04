import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import fontkit from "@pdf-lib/fontkit";
import {
  PDFDocument,
  StandardFonts,
  rgb,
  type PDFFont,
  type PDFPage,
  type RGB,
} from "pdf-lib";
import { site } from "../config/site";
import { guideContent } from "../content/guide";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 54;
const CONTENT_W = PAGE_W - MARGIN * 2;
const TOTAL_PAGES = 5;

const night = rgb(0.043, 0.047, 0.055);
const paper = rgb(0.957, 0.957, 0.949);
const ink = rgb(0.082, 0.09, 0.102);
const muted = rgb(0.4, 0.42, 0.45);
const line = rgb(0.83, 0.83, 0.81);
const accent = hexToRgb(site.colors.accent);

type Fonts = {
  display: PDFFont;
  body: PDFFont;
  bold: PDFFont;
};

function hexToRgb(hex: string): RGB {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return rgb(
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  );
}

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
): string[] {
  const lines: string[] = [];

  for (const paragraph of text.split("\n")) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }

    if (current) lines.push(current);
  }

  return lines;
}

function paragraph(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  font: PDFFont,
  size: number,
  lineHeight: number,
  color: RGB,
  opacity = 1,
): number {
  const lines = wrapText(text, font, size, maxWidth);

  lines.forEach((value, index) => {
    page.drawText(value, {
      x,
      y: y - index * lineHeight,
      font,
      size,
      color,
      opacity,
    });
  });

  return y - lines.length * lineHeight;
}

function rightAligned(
  page: PDFPage,
  text: string,
  y: number,
  font: PDFFont,
  size: number,
  color: RGB,
): void {
  page.drawText(text, {
    x: PAGE_W - MARGIN - font.widthOfTextAtSize(text, size),
    y,
    font,
    size,
    color,
  });
}

function chrome(page: PDFPage, fonts: Fonts, pageNumber: number): void {
  page.drawLine({
    start: { x: MARGIN, y: 46 },
    end: { x: PAGE_W - MARGIN, y: 46 },
    thickness: 0.7,
    color: line,
  });

  page.drawText(site.name.toUpperCase(), {
    x: MARGIN,
    y: 33,
    font: fonts.display,
    size: 7.5,
    color: ink,
  });

  const contact = `${site.phone} | ${site.email}`;
  page.drawText(contact, {
    x: PAGE_W / 2 - fonts.bold.widthOfTextAtSize(contact, 6.6) / 2,
    y: 33.5,
    font: fonts.bold,
    size: 6.6,
    color: muted,
  });

  const pageLabel = `${String(pageNumber).padStart(2, "0")} / ${String(
    TOTAL_PAGES,
  ).padStart(2, "0")}`;
  rightAligned(page, pageLabel, 33.5, fonts.bold, 6.8, muted);
}

function pageHeader(page: PDFPage, fonts: Fonts): void {
  page.drawText(site.name.toUpperCase(), {
    x: MARGIN,
    y: PAGE_H - 57,
    font: fonts.display,
    size: 10,
    color: ink,
  });
  rightAligned(
    page,
    "BEGINNER STRENGTH GUIDE",
    PAGE_H - 54,
    fonts.bold,
    6.8,
    muted,
  );
  page.drawLine({
    start: { x: MARGIN, y: PAGE_H - 68 },
    end: { x: PAGE_W - MARGIN, y: PAGE_H - 68 },
    thickness: 1,
    color: accent,
  });
}

function contentPage(doc: PDFDocument, fonts: Fonts): PDFPage {
  const page = doc.addPage([PAGE_W, PAGE_H]);
  page.drawRectangle({
    x: 0,
    y: 0,
    width: PAGE_W,
    height: PAGE_H,
    color: paper,
  });
  pageHeader(page, fonts);
  return page;
}

function drawEyebrow(page: PDFPage, fonts: Fonts, value: string, y: number) {
  page.drawText(value.toUpperCase(), {
    x: MARGIN,
    y,
    font: fonts.bold,
    size: 7.5,
    color: accent,
  });
}

function drawCover(doc: PDFDocument, fonts: Fonts): void {
  const page = doc.addPage([PAGE_W, PAGE_H]);
  page.drawRectangle({
    x: 0,
    y: 0,
    width: PAGE_W,
    height: PAGE_H,
    color: night,
  });
  page.drawRectangle({
    x: 0,
    y: PAGE_H - 8,
    width: PAGE_W,
    height: 8,
    color: accent,
  });

  page.drawCircle({
    x: PAGE_W - 12,
    y: PAGE_H - 160,
    size: 178,
    borderColor: accent,
    borderWidth: 1.2,
    opacity: 0.32,
  });
  page.drawCircle({
    x: PAGE_W - 12,
    y: PAGE_H - 160,
    size: 132,
    borderColor: accent,
    borderWidth: 0.6,
    opacity: 0.2,
  });

  page.drawText(site.name.toUpperCase(), {
    x: MARGIN,
    y: PAGE_H - 64,
    font: fonts.display,
    size: 15,
    color: accent,
  });
  page.drawText(guideContent.eyebrow.toUpperCase(), {
    x: MARGIN,
    y: PAGE_H - 84,
    font: fonts.bold,
    size: 7.2,
    color: paper,
    opacity: 0.6,
  });

  let y = paragraph(
    page,
    site.guide.title.toUpperCase(),
    MARGIN,
    PAGE_H - 208,
    450,
    fonts.display,
    62,
    57,
    paper,
  );

  page.drawRectangle({
    x: MARGIN,
    y: y - 18,
    width: 48,
    height: 4,
    color: accent,
  });

  paragraph(
    page,
    guideContent.intro,
    MARGIN,
    y - 56,
    355,
    fonts.body,
    10.5,
    16,
    paper,
    0.72,
  );

  const metaY = 255;
  const meta = [
    { value: `${guideContent.days.length}`, label: "DAYS A WEEK" },
    { value: `${guideContent.trackerWeeks.length}`, label: "WEEKS" },
    { value: "3", label: "FULL-BODY PLANS" },
  ];

  meta.forEach((item, index) => {
    const x = MARGIN + index * 130;
    page.drawText(item.value, {
      x,
      y: metaY,
      font: fonts.display,
      size: 30,
      color: accent,
    });
    page.drawText(item.label, {
      x,
      y: metaY - 16,
      font: fonts.bold,
      size: 6.8,
      color: paper,
      opacity: 0.55,
    });
  });

  page.drawLine({
    start: { x: MARGIN, y: 168 },
    end: { x: PAGE_W - MARGIN, y: 168 },
    thickness: 0.6,
    color: paper,
    opacity: 0.18,
  });

  page.drawText("QUESTIONS?", {
    x: MARGIN,
    y: 144,
    font: fonts.bold,
    size: 6.8,
    color: accent,
  });
  paragraph(
    page,
    `Talk to a coach at ${site.name}.`,
    MARGIN,
    128,
    240,
    fonts.body,
    9.5,
    13,
    paper,
    0.8,
  );

  const contactX = PAGE_W - MARGIN - 210;
  page.drawText(site.phone, {
    x: contactX,
    y: 144,
    font: fonts.bold,
    size: 8.5,
    color: paper,
  });
  page.drawText(site.email, {
    x: contactX,
    y: 130,
    font: fonts.body,
    size: 8.5,
    color: paper,
    opacity: 0.75,
  });
  page.drawText(site.address, {
    x: contactX,
    y: 116,
    font: fonts.body,
    size: 7.2,
    color: paper,
    opacity: 0.55,
  });

  const footer = `${site.name} | ${site.city}`;
  page.drawText(footer, {
    x: MARGIN,
    y: 34,
    font: fonts.bold,
    size: 6.5,
    color: paper,
    opacity: 0.45,
  });
  rightAligned(page, "01 / 05", 34, fonts.bold, 6.8, paper);
}

function drawBeforeYouStart(doc: PDFDocument, fonts: Fonts): void {
  const page = contentPage(doc, fonts);

  drawEyebrow(page, fonts, "Before you start", PAGE_H - 110);
  let y = paragraph(
    page,
    "Start safely, then add load.",
    MARGIN,
    PAGE_H - 148,
    CONTENT_W,
    fonts.display,
    36,
    38,
    ink,
  );
  y = paragraph(
    page,
    guideContent.intro,
    MARGIN,
    y - 18,
    CONTENT_W - 30,
    fonts.body,
    10.8,
    16,
    muted,
  );
  y -= 26;

  guideContent.beforeYouStart.forEach((item, index) => {
    page.drawText(String(index + 1).padStart(2, "0"), {
      x: MARGIN,
      y: y - 3,
      font: fonts.bold,
      size: 8.5,
      color: accent,
    });
    y = paragraph(
      page,
      item,
      MARGIN + 26,
      y,
      CONTENT_W - 26,
      fonts.body,
      10.8,
      15.5,
      ink,
    );
    y -= 15;
  });

  const boxTop = 152;
  page.drawRectangle({
    x: MARGIN,
    y: boxTop,
    width: CONTENT_W,
    height: 88,
    color: night,
  });
  page.drawRectangle({
    x: MARGIN,
    y: boxTop,
    width: 5,
    height: 88,
    color: accent,
  });
  page.drawText("THE SHORT VERSION", {
    x: MARGIN + 22,
    y: boxTop + 62,
    font: fonts.bold,
    size: 6.8,
    color: accent,
  });
  paragraph(
    page,
    "Warm up. Lift with control. Rest. Repeat.",
    MARGIN + 22,
    boxTop + 40,
    CONTENT_W - 44,
    fonts.display,
    19,
    22,
    paper,
  );

  chrome(page, fonts, 2);
}

function drawPlan(doc: PDFDocument, fonts: Fonts): void {
  const page = contentPage(doc, fonts);

  drawEyebrow(page, fonts, "The plan", PAGE_H - 110);
  let y = paragraph(
    page,
    "Three days. Full body.",
    MARGIN,
    PAGE_H - 148,
    CONTENT_W,
    fonts.display,
    36,
    38,
    ink,
  );
  y = paragraph(
    page,
    guideContent.planIntro,
    MARGIN,
    y - 14,
    CONTENT_W - 20,
    fonts.body,
    10.5,
    15.5,
    muted,
  );
  y -= 24;

  guideContent.days.forEach((day) => {
    const cardTop = y;
    const cardHeight = 104;

    page.drawRectangle({
      x: MARGIN,
      y: cardTop - cardHeight,
      width: CONTENT_W,
      height: cardHeight,
      borderColor: line,
      borderWidth: 0.8,
    });

    page.drawCircle({
      x: MARGIN + 24,
      y: cardTop - 27,
      size: 12,
      color: accent,
    });
    page.drawText(day.letter, {
      x: MARGIN + 20.5,
      y: cardTop - 31,
      font: fonts.display,
      size: 12,
      color: night,
    });

    page.drawText(day.title, {
      x: MARGIN + 46,
      y: cardTop - 31,
      font: fonts.display,
      size: 16,
      color: ink,
    });
    rightAligned(
      page,
      `${day.exercises.length} EXERCISES`,
      cardTop - 29,
      fonts.bold,
      6.8,
      muted,
    );

    let rowY = cardTop - 51;
    day.exercises.forEach((exercise) => {
      page.drawText(exercise.name, {
        x: MARGIN + 16,
        y: rowY,
        font: fonts.body,
        size: 9.8,
        color: ink,
      });
      page.drawText(exercise.sets, {
        x: PAGE_W - MARGIN - 16 - fonts.bold.widthOfTextAtSize(exercise.sets, 8.8),
        y: rowY,
        font: fonts.bold,
        size: 8.8,
        color: muted,
      });
      page.drawLine({
        start: { x: MARGIN + 16, y: rowY - 5.5 },
        end: { x: PAGE_W - MARGIN - 16, y: rowY - 5.5 },
        thickness: 0.4,
        color: line,
      });
      rowY -= 13.5;
    });

    y = cardTop - cardHeight - 10;
  });

  page.drawText("REST 60-90 SECONDS BETWEEN SETS.", {
    x: MARGIN,
    y: 128,
    font: fonts.bold,
    size: 7.2,
    color: accent,
  });
  paragraph(
    page,
    "If a movement does not feel right, use a lighter weight or ask a coach for a variation.",
    MARGIN,
    111,
    CONTENT_W - 10,
    fonts.body,
    9.5,
    14,
    muted,
  );

  chrome(page, fonts, 3);
}

function drawProgression(doc: PDFDocument, fonts: Fonts): void {
  const page = contentPage(doc, fonts);

  drawEyebrow(page, fonts, "Progression", PAGE_H - 110);
  let y = paragraph(
    page,
    "Add weight, not chaos.",
    MARGIN,
    PAGE_H - 148,
    CONTENT_W,
    fonts.display,
    36,
    38,
    ink,
  );
  y = paragraph(
    page,
    guideContent.progressionIntro,
    MARGIN,
    y - 18,
    CONTENT_W - 30,
    fonts.body,
    11,
    16.5,
    muted,
  );
  y -= 34;

  guideContent.progression.forEach((item, index) => {
    page.drawText(String(index + 1).padStart(2, "0"), {
      x: MARGIN,
      y: y - 3,
      font: fonts.bold,
      size: 8.5,
      color: accent,
    });
    y = paragraph(
      page,
      item,
      MARGIN + 30,
      y,
      CONTENT_W - 30,
      fonts.body,
      11,
      16.5,
      ink,
    );
    y -= 22;
  });

  const boxTop = 250;
  page.drawRectangle({
    x: MARGIN,
    y: boxTop,
    width: CONTENT_W,
    height: 120,
    color: night,
  });
  page.drawRectangle({
    x: MARGIN,
    y: boxTop,
    width: 5,
    height: 120,
    color: accent,
  });
  page.drawText("THE RULE", {
    x: MARGIN + 24,
    y: boxTop + 90,
    font: fonts.bold,
    size: 6.8,
    color: accent,
  });
  paragraph(
    page,
    "Only add weight when every rep is clean.",
    MARGIN + 24,
    boxTop + 64,
    CONTENT_W - 48,
    fonts.display,
    24,
    27,
    paper,
  );
  paragraph(
    page,
    "If your form slips, repeat the weight. A clean rep beats a heavy one.",
    MARGIN + 24,
    boxTop + 32,
    CONTENT_W - 48,
    fonts.body,
    9.5,
    13,
    paper,
    0.7,
  );

  page.drawText("LOG THE WEIGHT. BEAT THE WEIGHT.", {
    x: MARGIN,
    y: 186,
    font: fonts.bold,
    size: 7.2,
    color: muted,
  });

  chrome(page, fonts, 4);
}

function drawTracker(doc: PDFDocument, fonts: Fonts): void {
  const page = contentPage(doc, fonts);

  drawEyebrow(page, fonts, "Four-week tracker", PAGE_H - 110);
  let y = paragraph(
    page,
    "Track the work.",
    MARGIN,
    PAGE_H - 148,
    CONTENT_W,
    fonts.display,
    36,
    38,
    ink,
  );
  y = paragraph(
    page,
    guideContent.trackerIntro,
    MARGIN,
    y - 14,
    CONTENT_W - 20,
    fonts.body,
    10.5,
    15.5,
    muted,
  );
  y -= 24;

  const tableTop = y;
  const headerHeight = 28;
  const rowHeight = 66;
  const columns = [54, 112, 112, 112];
  const notesWidth =
    CONTENT_W - columns.reduce((total, width) => total + width, 0);

  page.drawRectangle({
    x: MARGIN,
    y: tableTop - headerHeight,
    width: CONTENT_W,
    height: headerHeight,
    color: night,
  });

  const headers = ["WEEK", "DAY A", "DAY B", "DAY C", "NOTES"];
  let columnX = MARGIN;
  headers.forEach((header, index) => {
    page.drawText(header, {
      x: columnX + 10,
      y: tableTop - 18,
      font: fonts.bold,
      size: 6.8,
      color: index === 0 ? accent : paper,
    });
    columnX +=
      index < columns.length ? columns[index] : notesWidth;
  });

  for (let row = 0; row < guideContent.trackerWeeks.length; row += 1) {
    const rowTop = tableTop - headerHeight - row * rowHeight;
    const rowBottom = rowTop - rowHeight;

    page.drawRectangle({
      x: MARGIN,
      y: rowBottom,
      width: CONTENT_W,
      height: rowHeight,
      borderColor: line,
      borderWidth: 0.7,
    });

    page.drawText(guideContent.trackerWeeks[row], {
      x: MARGIN + 10,
      y: rowTop - 19,
      font: fonts.bold,
      size: 8.5,
      color: ink,
    });

    let dividerX = MARGIN;
    columns.forEach((width) => {
      dividerX += width;
      page.drawLine({
        start: { x: dividerX, y: rowBottom },
        end: { x: dividerX, y: rowTop },
        thickness: 0.5,
        color: line,
      });
    });
  }

  const tableBottom =
    tableTop - headerHeight - guideContent.trackerWeeks.length * rowHeight;

  page.drawText("TIP: NOTE THE WEIGHT AND REPS, NOT JUST A TICK.", {
    x: MARGIN,
    y: tableBottom - 18,
    font: fonts.bold,
    size: 6.8,
    color: muted,
  });

  page.drawRectangle({
    x: MARGIN,
    y: 96,
    width: CONTENT_W,
    height: 76,
    borderColor: accent,
    borderWidth: 0.8,
  });
  page.drawText("A NOTE BEFORE YOU LIFT", {
    x: MARGIN + 18,
    y: 146,
    font: fonts.bold,
    size: 6.8,
    color: accent,
  });
  paragraph(
    page,
    guideContent.disclaimer,
    MARGIN + 18,
    130,
    CONTENT_W - 36,
    fonts.body,
    8.8,
    12,
    ink,
  );

  chrome(page, fonts, 5);
}

async function main() {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(`${site.guide.title} — ${site.name}`);
  doc.setAuthor(site.name);
  doc.setSubject("A beginner strength guide");
  doc.setCreator(`${site.name} website`);

  const displayBytes = readFileSync(
    resolve(process.cwd(), "scripts/fonts/Anton-Regular.ttf"),
  );

  const fonts: Fonts = {
    display: await doc.embedFont(displayBytes, { subset: true }),
    body: await doc.embedFont(StandardFonts.Helvetica),
    bold: await doc.embedFont(StandardFonts.HelveticaBold),
  };

  drawCover(doc, fonts);
  drawBeforeYouStart(doc, fonts);
  drawPlan(doc, fonts);
  drawProgression(doc, fonts);
  drawTracker(doc, fonts);

  const outputPath = resolve(
    process.cwd(),
    "public",
    site.guide.filePath.replace(/^\/+/, ""),
  );
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, await doc.save());

  const size = statSync(outputPath).size;
  console.log(
    `Generated ${outputPath} — ${doc.getPageCount()} pages, ${(
      size / 1024
    ).toFixed(1)} KB`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
