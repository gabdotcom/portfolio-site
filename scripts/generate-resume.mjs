import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const root = path.resolve(import.meta.dirname, "..");
const data = JSON.parse(
  fs.readFileSync(path.join(root, "content/resume/ats.json"), "utf8"),
);
const output = path.join(root, "public/resume/gabriel-reyes-resume.pdf");

const PAGE = "A4";
const MARGIN = { top: 36, bottom: 34, left: 42, right: 42 };
const BODY_SIZE = 9.1;
const SMALL_SIZE = 8.5;
const HEADING_SIZE = 9.1;
const LINE_GAP = 1.4;
const SECTION_GAP = 9;

const doc = new PDFDocument({
  size: PAGE,
  margins: MARGIN,
  info: {
    Title: "Gabriel Cano Reyes - Resume",
    Author: "Gabriel Cano Reyes",
    Subject: "Entry-Level NOC / Network Operations Resume",
    Keywords:
      "NOC, network operations, CCNA, VLAN, 802.1Q, VTP, STP, trunk troubleshooting, inter-VLAN routing, SSH, Packet Tracer, Fedora Linux",
    Creator: "portfolio-site resume generator",
    Producer: "pdfkit",
  },
});

const stream = fs.createWriteStream(output);
doc.pipe(stream);

const contentWidth =
  doc.page.width - doc.page.margins.left - doc.page.margins.right;
const left = doc.page.margins.left;
const bottomLimit = doc.page.height - doc.page.margins.bottom;

function setBody() {
  doc.font("Helvetica").fontSize(BODY_SIZE).fillColor("#000000");
}

function setSmall() {
  doc.font("Helvetica").fontSize(SMALL_SIZE).fillColor("#000000");
}

function section(title) {
  const y = doc.y + SECTION_GAP;
  doc
    .font("Helvetica-Bold")
    .fontSize(HEADING_SIZE)
    .fillColor("#000000")
    .text(title.toUpperCase(), left, y, {
      width: contentWidth,
      characterSpacing: 0.75,
      lineGap: 0,
    });
  doc
    .moveTo(left, y + 11.5)
    .lineTo(left + contentWidth, y + 11.5)
    .lineWidth(0.55)
    .strokeColor("#000000")
    .stroke();
  doc.y = y + 16.5;
}

function rule(y) {
  doc
    .moveTo(left, y)
    .lineTo(left + contentWidth, y)
    .lineWidth(0.55)
    .strokeColor("#000000")
    .stroke();
}

function paragraph(text, options = {}) {
  setBody();
  doc.text(text, left, doc.y, {
    width: contentWidth,
    lineGap: LINE_GAP,
    align: "left",
    ...options,
  });
}

function bullets(items) {
  for (const item of items) {
    const y = doc.y;
    setBody();
    doc.text("•", left + 1, y, { width: 10, lineGap: LINE_GAP });
    doc.text(item, left + 13, y, {
      width: contentWidth - 13,
      lineGap: LINE_GAP,
    });
    doc.y += 1.2;
  }
}

function entryHeader(title, meta) {
  const y = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(BODY_SIZE + 0.5)
    .fillColor("#000000")
    .text(title, left, y, { width: contentWidth - 110, lineGap: LINE_GAP });
  doc
    .font("Helvetica")
    .fontSize(SMALL_SIZE)
    .fillColor("#000000")
    .text(meta, left + contentWidth - 110, y, {
      width: 110,
      align: "right",
      lineGap: LINE_GAP,
    });
  doc.y = y + 11.5;
}

function entrySubtitle(text) {
  setSmall();
  doc.text(text, left, doc.y, { width: contentWidth, lineGap: 1 });
  doc.y += 1;
}

// Header
doc
  .font("Helvetica-Bold")
  .fontSize(17)
  .fillColor("#000000")
  .text(data.name, left, doc.y, {
    width: contentWidth,
    characterSpacing: 0.4,
    lineGap: 0,
  });

doc
  .font("Helvetica-Bold")
  .fontSize(9.2)
  .fillColor("#000000")
  .text(data.title, left, doc.y + 2, {
    width: contentWidth,
    characterSpacing: 0.65,
    lineGap: 0,
  });

setSmall();
doc.text(data.contact.line1.join("  |  "), left, doc.y + 4, {
  width: contentWidth,
  lineGap: 0,
});

const linkY = doc.y + 2;
const linkText = data.contact.links.map((link) => link.label).join("  |  ");
setSmall();
doc.text(linkText, left, linkY, { width: contentWidth, lineGap: 0 });

let linkX = left;
for (const link of data.contact.links) {
  const width = doc.widthOfString(link.label);
  doc.link(linkX, linkY, width, 10, link.url);
  linkX += width + doc.widthOfString("  |  ");
}

rule(linkY + 12);
doc.y = linkY + 18;

// Summary
section("Summary");
paragraph(data.summary);

// Certifications
section("Certifications");
for (const certification of data.certifications) {
  paragraph(certification);
}

// Skills
section("Technical Skills");
for (const skill of data.skills) {
  setBody();
  doc
    .font("Helvetica-Bold")
    .fontSize(BODY_SIZE - 0.2)
    .fillColor("#000000")
    .text(`${skill.label}: `, left, doc.y, {
      width: contentWidth,
      continued: true,
      lineGap: LINE_GAP,
    });
  doc
    .font("Helvetica")
    .fontSize(BODY_SIZE)
    .fillColor("#000000")
    .text(skill.value, {
      width: contentWidth,
      lineGap: LINE_GAP,
    });
  doc.y += 0.8;
}

// Projects
section("Projects");
for (const project of data.projects) {
  entryHeader(project.title, project.period);
  entrySubtitle(project.subtitle);
  bullets(project.bullets);
  doc.y += 1.5;
}

// Experience
section("Experience");
for (const job of data.experience) {
  entryHeader(job.title, job.period);
  entrySubtitle(`${job.org} | ${job.location}`);
  bullets(job.bullets);
  doc.y += 1.5;
}

// Education
section("Education");
entryHeader(data.education.degree, data.education.period);
entrySubtitle(`${data.education.school} | ${data.education.location}`);
paragraph(data.education.details);

const finalY = doc.y;
if (finalY > bottomLimit) {
  console.error(
    `Resume overflow: content ended at ${finalY.toFixed(1)}pt, limit is ${bottomLimit.toFixed(1)}pt.`,
  );
  doc.end();
  process.exitCode = 1;
} else {
  console.log(
    `Resume fits: content ended at ${finalY.toFixed(1)}pt, limit ${bottomLimit.toFixed(1)}pt.`,
  );
}

doc.end();

await new Promise((resolve, reject) => {
  stream.on("finish", resolve);
  stream.on("error", reject);
});

console.log(`Wrote ${path.relative(root, output)}`);
