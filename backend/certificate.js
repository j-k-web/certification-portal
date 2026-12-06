// Builds the certificate PDF for a student.
//
// HOW TO USE YOUR OWN CERTIFICATE DESIGN
//   1. Save your design as  backend/assets/certificate-template.png  (or .jpg),
//      with the name area left blank. Landscape works best (e.g. A4 landscape).
//   2. The student's registered name is printed on top of it. If the name is not
//      sitting in the right spot, change NAME_BOX below (values are fractions of
//      the page: x/y = top-left corner of the box, w/h = its size).
//
// With no template file, a simple neutral placeholder design is generated so the
// flow can be tested end to end.

const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const PAGE = { width: 841.89, height: 595.28 }; // A4 landscape, in points

// Where the name goes. Centered inside this box.
// Tuned for the supplied design (name sits between "presented to" and the line).
const NAME_BOX = { x: 0.20, y: 0.475, w: 0.60, h: 0.105 };
const NAME_COLOR = '#1a1a1a';
const NAME_FONT = 'Helvetica-Bold';
const NAME_MAX_SIZE = 40;
const NAME_MIN_SIZE = 10;

function findTemplate() {
  for (const ext of ['png', 'jpg', 'jpeg']) {
    const file = path.join(__dirname, 'assets', `certificate-template.${ext}`);
    if (fs.existsSync(file)) return file;
  }
  return null;
}

function drawName(doc, name) {
  const box = {
    x: NAME_BOX.x * PAGE.width,
    y: NAME_BOX.y * PAGE.height,
    w: NAME_BOX.w * PAGE.width,
    h: NAME_BOX.h * PAGE.height
  };

  // Shrink long names until they fit on one line
  let size = NAME_MAX_SIZE;
  doc.font(NAME_FONT);
  while (size > NAME_MIN_SIZE && doc.fontSize(size).widthOfString(name) > box.w) size -= 1;

  doc.fillColor(NAME_COLOR).fontSize(size);
  const textHeight = doc.heightOfString(name, { width: box.w, align: 'center', lineBreak: false });
  doc.text(name, box.x, box.y + (box.h - textHeight) / 2, {
    width: box.w,
    align: 'center',
    lineBreak: false
  });
}

function drawPlaceholder(doc) {
  const { width: W, height: H } = PAGE;

  doc.rect(0, 0, W, H).fill('#fffdf7');
  doc.lineWidth(6).strokeColor('#1e3a8a').rect(24, 24, W - 48, H - 48).stroke();
  doc.lineWidth(1.5).strokeColor('#b8860b').rect(36, 36, W - 72, H - 72).stroke();

  doc.fillColor('#1e3a8a').font('Times-Bold').fontSize(42)
    .text('CERTIFICATE', 0, 110, { width: W, align: 'center', characterSpacing: 6 });
  doc.fillColor('#b8860b').font('Times-Roman').fontSize(18)
    .text('OF ACHIEVEMENT', 0, 160, { width: W, align: 'center', characterSpacing: 4 });

  doc.fillColor('#475569').font('Times-Italic').fontSize(16)
    .text('This is to certify that', 0, 235, { width: W, align: 'center' });

  // underline for the name
  doc.lineWidth(1).strokeColor('#94a3b8')
    .moveTo(W * 0.2, H * (NAME_BOX.y + NAME_BOX.h) + 4)
    .lineTo(W * 0.8, H * (NAME_BOX.y + NAME_BOX.h) + 4).stroke();

  doc.fillColor('#475569').font('Times-Italic').fontSize(16)
    .text('has successfully completed the assessment in', 0, 372, { width: W, align: 'center' });
  doc.fillColor('#1e3a8a').font('Times-Bold').fontSize(26)
    .text('COMMUNICATION SKILLS', 0, 405, { width: W, align: 'center' });
}

// Resolves with the finished PDF as a Buffer
function buildCertificate(fullname) {
  return new Promise((resolve, reject) => {
    const name = String(fullname || '').trim().replace(/\s+/g, ' ');
    const doc = new PDFDocument({ size: [PAGE.width, PAGE.height], margin: 0, info: { Title: 'Certificate' } });
    const chunks = [];
    doc.on('data', c => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const template = findTemplate();
    if (template) doc.image(template, 0, 0, { width: PAGE.width, height: PAGE.height });
    else drawPlaceholder(doc);

    drawName(doc, name);
    doc.end();
  });
}

module.exports = { buildCertificate };
