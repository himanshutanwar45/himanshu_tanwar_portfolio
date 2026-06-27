import { jsPDF } from 'jspdf';
import { personalInfo, skills, experience, certifications, education } from '../data/portfolioData';

// ── Professional Palette (single accent, max 2 colors) ────────────────────────
const C = {
  sb:   [20,  26,  56],    // sidebar: deep navy
  acc:  [41,  98, 255],    // accent: professional blue
  accD: [29,  71, 185],    // accent dark (for borders/dots)
  dark: [17,  24,  39],    // near-black headings
  med:  [55,  65,  81],    // body text
  mute: [107, 114, 128],   // muted text
  lite: [156, 163, 175],   // very muted
  bg:   [249, 250, 251],   // section bg
  bord: [229, 231, 235],   // dividers
  W:    [255, 255, 255],
  sbT:  [241, 245, 249],   // sidebar primary text
  sbM:  [148, 163, 184],   // sidebar muted
  sbA:  [147, 197, 253],   // sidebar accent (blue-300)
  sbC:  [28,  35,  75],    // sidebar subtle card bg
};

// ── Layout ────────────────────────────────────────────────────────────────────
const PW = 210, PH = 297;
const SB  = 65;
const SP  = 9;
const SUW = SB - SP * 2;
const CX  = SB + 10;
const CW  = PW - CX - 10;
const SCX = SB / 2;

// ── Helpers ───────────────────────────────────────────────────────────────────
const sf = (doc, sz, st = 'normal', col = C.dark) => {
  doc.setFontSize(sz);
  doc.setFont('helvetica', st);
  doc.setTextColor(...col);
};

const ctr = (doc, text, cx, y) =>
  doc.text(text, cx - doc.getTextWidth(text) / 2, y);

function drawPageBase(doc) {
  doc.setFillColor(...C.sb);
  doc.rect(0, 0, SB, PH, 'F');
  doc.setFillColor(...C.W);
  doc.rect(SB, 0, PW - SB, PH, 'F');
}

function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? [parseInt(r[1], 16), parseInt(r[2], 16), parseInt(r[3], 16)] : null;
}

// ── Main export ───────────────────────────────────────────────────────────────
export function generateResumePDF() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  drawPageBase(doc);

  // ── Sidebar page-break helper ─────────────────────────────────────────────
  const sbCheck = (sy, need = 20) => {
    if (sy + need > PH - 14) {
      doc.addPage();
      drawPageBase(doc);
      return 14;
    }
    return sy;
  };

  // Sidebar section label — thin uppercase label with underline
  const sbSec = (sy, label) => {
    sy = sbCheck(sy, 12);
    sf(doc, 5.5, 'bold', C.sbA);
    doc.text(label.toUpperCase(), SP, sy);
    doc.setDrawColor(...C.sbA);
    doc.setLineWidth(0.2);
    doc.line(SP, sy + 1.5, SB - SP, sy + 1.5);
    return sy + 6.5;
  };

  // Thin sidebar divider
  const sbDivider = (sy) => {
    doc.setDrawColor(35, 44, 85);
    doc.setLineWidth(0.3);
    doc.line(SP, sy, SB - SP, sy);
    return sy + 5;
  };

  // ╔══════════════════════════════╗
  // ║         SIDEBAR              ║
  // ╚══════════════════════════════╝

  // ── Monogram block ───────────────────────────────────────────────────────
  const initials = personalInfo.name.split(' ').map(n => n[0]).join('');
  doc.setFillColor(...C.acc);
  doc.roundedRect(SCX - 13, 12, 26, 26, 3, 3, 'F');
  sf(doc, 14, 'bold', C.W);
  ctr(doc, initials, SCX, 28.5);

  // ── Name & title ─────────────────────────────────────────────────────────
  sf(doc, 10.5, 'bold', C.sbT);
  ctr(doc, 'Himanshu', SCX, 47);
  ctr(doc, 'Tanwar', SCX, 54);

  sf(doc, 6, 'normal', C.sbA);
  ctr(doc, 'Senior SQL Developer', SCX, 60.5);

  sf(doc, 5.5, 'normal', C.sbM);
  ctr(doc, '9+ Years Experience', SCX, 66);

  // ── Open-to-work badge ───────────────────────────────────────────────────
  const badgeGreen  = [22, 101, 52];
  const badgeTextCl = [134, 239, 172];
  doc.setFillColor(...badgeGreen);
  doc.roundedRect(SP + 2, 70, SUW - 4, 6.5, 1.5, 1.5, 'F');

  // Draw dot manually (helvetica can't render ●)
  sf(doc, 5.5, 'bold', badgeTextCl);
  const badgeLabel  = 'Open to Opportunities';
  const labelW      = doc.getTextWidth(badgeLabel);
  const dotR        = 1;
  const gap         = 1.5;
  const totalW      = dotR * 2 + gap + labelW;
  const startX      = SCX - totalW / 2;
  doc.setFillColor(...badgeTextCl);
  doc.circle(startX + dotR, 73.5, dotR, 'F');
  doc.text(badgeLabel, startX + dotR * 2 + gap, 74.2);

  let sy = 82;
  sy = sbDivider(sy);

  // ── CONTACT ──────────────────────────────────────────────────────────────
  sy = sbSec(sy, 'Contact');

  const contacts = [
    { label: 'Email',    val: personalInfo.email },
    { label: 'Location', val: 'New Delhi – 110046, India' },
    { label: 'LinkedIn', val: 'linkedin.com/in/himanshu-tanwar-7236877a' },
  ];
  contacts.forEach(({ label, val }) => {
    const lines = doc.splitTextToSize(val, SUW);
    sy = sbCheck(sy, 3.5 + lines.length * 3.8 + 3);
    sf(doc, 5, 'bold', C.sbM);
    doc.text(label, SP, sy);
    sy += 3.5;
    sf(doc, 5.5, 'normal', C.sbT);
    doc.text(lines, SP, sy);
    sy += lines.length * 3.8 + 3;
  });
  sy += 2;
  sy = sbDivider(sy);

  // ── EDUCATION ────────────────────────────────────────────────────────────
  sy = sbSec(sy, 'Education');

  education.forEach((edu) => {
    const degLines  = doc.splitTextToSize(edu.degree, SUW);
    const instLines = doc.splitTextToSize(edu.institution, SUW);
    const need = degLines.length * 4 + instLines.length * 3.5 + 7;
    sy = sbCheck(sy, need);

    sf(doc, 6.5, 'bold', C.sbT);
    doc.text(degLines, SP, sy);
    sy += degLines.length * 4 + 1;

    sf(doc, 5.5, 'normal', C.sbM);
    doc.text(instLines, SP, sy);
    sy += instLines.length * 3.5 + 1;

    sf(doc, 5.5, 'bold', C.sbA);
    doc.text(edu.year, SP, sy);
    sy += 5;
  });
  sy = sbDivider(sy);

  // ── SKILLS (clean bullet list — no percentage bars) ───────────────────────
  sy = sbSec(sy, 'Technical Skills');

  skills.forEach((cat) => {
    const catNeed = 4.5 + cat.items.length * 4.2 + 3;
    sy = sbCheck(sy, catNeed);

    sf(doc, 5.5, 'bold', C.sbA);
    doc.text(cat.category.toUpperCase(), SP, sy);
    sy += 4.5;

    cat.items.forEach((sk) => {
      sy = sbCheck(sy, 4.2);
      sf(doc, 5.5, 'normal', C.sbT);
      doc.text('–  ' + sk.name.replace(/\s*\(.*?\)/g, ''), SP + 1, sy);
      sy += 4.2;
    });
    sy += 3;
  });

  sy = sbDivider(sy);

  // ── CERTIFICATIONS ───────────────────────────────────────────────────────
  sy = sbSec(sy, 'Certifications');

  certifications.forEach((cert) => {
    const titleLines = doc.splitTextToSize(cert.title, SUW);
    const provLines  = doc.splitTextToSize(cert.provider, SUW);
    const need = titleLines.length * 4 + provLines.length * 3.5 + 7;
    sy = sbCheck(sy, need);

    sf(doc, 6, 'bold', C.sbT);
    doc.text(titleLines, SP, sy);
    sy += titleLines.length * 4 + 1;

    sf(doc, 5.5, 'normal', C.sbM);
    doc.text(provLines, SP, sy);
    sy += provLines.length * 3.5 + 1;

    sf(doc, 5.5, 'bold', C.sbA);
    doc.text(cert.date, SP, sy);
    sy += 5;
  });

  // ╔══════════════════════════════╗
  // ║  MAIN CONTENT PAGE TRACKING  ║
  // ╚══════════════════════════════╝

  doc.setPage(1);
  let _mainPage = 1;

  const nextMainPage = () => {
    _mainPage++;
    if (_mainPage <= doc.internal.getNumberOfPages()) {
      doc.setPage(_mainPage);
    } else {
      doc.addPage();
      drawPageBase(doc);
    }
    return 14;
  };

  const mcCheck = (y, need = 20) => (y + need > PH - 14 ? nextMainPage() : y);

  // Main section header — accent left bar + uppercase label + full-width rule
  const mcSection = (y, label) => {
    if (y + 14 > PH - 12) y = nextMainPage();
    doc.setFillColor(...C.acc);
    doc.rect(CX, y, 2.5, 7, 'F');
    sf(doc, 8.5, 'bold', C.dark);
    doc.text(label.toUpperCase(), CX + 6, y + 5.5);
    doc.setDrawColor(...C.bord);
    doc.setLineWidth(0.3);
    doc.line(CX, y + 9, CX + CW, y + 9);
    return y + 14;
  };

  // ╔══════════════════════════════╗
  // ║       MAIN CONTENT           ║
  // ╚══════════════════════════════╝
  let y = 12;

  // ── KEY STATS ROW ─────────────────────────────────────────────────────────
  const stats = [
    { val: '4',   label: 'Companies Worked'      },
    { val: '90%', label: 'Manual Effort Reduced'  },
    { val: '50+', label: 'Reports Automated'      },
  ];
  const statW = CW / stats.length;

  // Subtle bg panel
  doc.setFillColor(...C.bg);
  doc.roundedRect(CX, y, CW, 17, 1.5, 1.5, 'F');
  doc.setDrawColor(...C.bord);
  doc.setLineWidth(0.25);
  doc.roundedRect(CX, y, CW, 17, 1.5, 1.5, 'S');
  // Top accent strip
  doc.setFillColor(...C.acc);
  doc.roundedRect(CX, y, CW, 1.5, 1, 1, 'F');

  stats.forEach((s, i) => {
    const cx = CX + i * statW + statW / 2;
    if (i > 0) {
      doc.setDrawColor(...C.bord);
      doc.setLineWidth(0.25);
      doc.line(CX + i * statW, y + 4, CX + i * statW, y + 15);
    }
    sf(doc, 11, 'bold', C.acc);
    ctr(doc, s.val, cx, y + 10);
    sf(doc, 5.5, 'normal', C.mute);
    ctr(doc, s.label, cx, y + 15);
  });
  y += 23;

  // ── PROFESSIONAL SUMMARY ─────────────────────────────────────────────────
  y = mcSection(y, 'Professional Summary');

  sf(doc, 8, 'normal', C.med);
  const bioLines = doc.splitTextToSize(personalInfo.bio, CW);
  const bioH = bioLines.length * 4.8;

  // Left accent bar sized to actual text height
  doc.setDrawColor(...C.acc);
  doc.setLineWidth(1.5);
  doc.line(CX + 0.75, y, CX + 0.75, y + bioH);
  doc.text(bioLines, CX + 5, y + 4);
  y += bioH + 8;

  // ── WORK EXPERIENCE ───────────────────────────────────────────────────────
  y = mcSection(y, 'Work Experience');

  const INDENT = CX + 6;   // consistent left indent for all content
  const RINDENT = CX + CW; // right edge

  experience.forEach((job, idx) => {
    y = mcCheck(y, 44);

    // ── Role header ──────────────────────────────────────────────────────
    // Filled circle marker + role title on same baseline
    doc.setFillColor(...C.acc);
    doc.circle(CX + 2, y + 3, 2, 'F');
    doc.setFillColor(...C.W);
    doc.circle(CX + 2, y + 3, 0.9, 'F');

    sf(doc, 10, 'bold', C.dark);
    doc.text(job.role, INDENT, y + 5);

    // Duration — right aligned, same baseline as role
    sf(doc, 7, 'normal', C.mute);
    const durW = doc.getTextWidth(job.duration);
    doc.text(job.duration, RINDENT - durW, y + 5);

    y += 8;

    // ── Company & Location ───────────────────────────────────────────────
    sf(doc, 8, 'bold', C.acc);
    doc.text(job.company, INDENT, y);
    y += 5;

    sf(doc, 6.5, 'normal', C.mute);
    doc.text(job.location, INDENT, y);
    y += 6;

    // ── Responsibilities ─────────────────────────────────────────────────
    job.responsibilities.forEach((r) => {
      y = mcCheck(y, 9);
      const wrapW = RINDENT - INDENT - 5;
      const lines = doc.splitTextToSize(r, wrapW);

      // Square accent bullet, vertically centred on first line
      doc.setFillColor(...C.acc);
      doc.rect(INDENT - 0.5, y - 1.2, 1.5, 1.5, 'F');

      sf(doc, 7.5, 'normal', C.med);
      doc.text(lines, INDENT + 3, y);
      y += lines.length * 4.5 + 1.8;
    });

    y += 2;

    // ── Tech stack ───────────────────────────────────────────────────────
    y = mcCheck(y, 7);
    sf(doc, 6, 'bold', C.acc);
    doc.text('Tech:', INDENT, y);
    const techPrefix = 'Tech:';
    sf(doc, 6, 'normal', C.mute);
    const techStr   = job.tech.join('  ·  ');
    const techWrapW = RINDENT - INDENT - doc.getTextWidth(techPrefix) - 2;
    const techLines = doc.splitTextToSize(techStr, techWrapW);
    doc.text(techLines, INDENT + doc.getTextWidth(techPrefix) + 2, y);
    y += techLines.length * 4 + 5;

    // ── Divider between jobs ─────────────────────────────────────────────
    if (idx < experience.length - 1) {
      y = mcCheck(y, 5);
      doc.setDrawColor(...C.bord);
      doc.setLineWidth(0.2);
      doc.line(CX, y, RINDENT, y);
      y += 6;
    }
  });

  // ── FOOTER (all pages) ────────────────────────────────────────────────────
  const total = doc.internal.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);

    // Sidebar footer
    doc.setFillColor(12, 16, 38);
    doc.rect(0, PH - 8, SB, 8, 'F');
    sf(doc, 5.5, 'normal', C.sbM);
    ctr(doc, personalInfo.name, SCX, PH - 3);

    // Main content footer
    doc.setFillColor(...C.bg);
    doc.rect(SB, PH - 8, PW - SB, 8, 'F');
    doc.setDrawColor(...C.bord);
    doc.setLineWidth(0.2);
    doc.line(SB, PH - 8, PW, PH - 8);
    sf(doc, 5.5, 'normal', C.lite);
    doc.text('himanshutanwar45@gmail.com  ·  New Delhi  ·  linkedin.com/in/himanshu-tanwar', CX, PH - 3);
    sf(doc, 5.5, 'bold', C.acc);
    const pg = `${i} / ${total}`;
    doc.text(pg, PW - 12 - doc.getTextWidth(pg), PH - 3);
  }

  doc.save('Himanshu_Tanwar_SQL_Developer_Resume.pdf');
}
