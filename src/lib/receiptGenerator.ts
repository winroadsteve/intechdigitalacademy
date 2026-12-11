import { formatNaira } from './studentTracking';

export interface PrintableReceiptData {
  studentName: string;
  studentEmail: string;
  studentUsername: string;
  passportPhotoUrl: string;
  phone: string;
  studyDuration: string;
  amountPaidNaira: number;
  receiptNumber: string;
  paymentCourse: string;
  paymentMethod: string;
  paymentDate: string;
  receiptStatus: 'pending' | 'processed';
  receiptNote: string;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function loadImageSafe(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadPrintableReceiptPng(data: PrintableReceiptData): Promise<void> {
  const canvas = document.createElement('canvas');
  const W = 1200;
  const H = 1520;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clean crisp white receipt background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Outer receipt border
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Top Emerald Academy Header Banner
  ctx.fillStyle = '#064e3b';
  ctx.fillRect(48, 48, W - 96, 190);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('OFFICIAL TUITION & PAYMENT RECEIPT', 96, 108);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 42px system-ui, -apple-system, sans-serif';
  ctx.fillText('Intech Digital Academy', 96, 162);

  ctx.fillStyle = '#d1fae5';
  ctx.font = '500 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('Practical Computer, Web Engineering & AI Studio Training', 96, 200);

  // Receipt Status Stamp on Top Right
  ctx.fillStyle = '#10b981';
  ctx.fillRect(W - 310, 96, 210, 56);
  ctx.fillStyle = '#052e16';
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PAID & VERIFIED', W - 205, 132);
  ctx.textAlign = 'left';

  // Receipt Meta Row
  let y = 300;
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('RECEIPT NUMBER', 96, y);
  ctx.fillText('PAYMENT DATE', 540, y);
  ctx.fillText('PAYMENT METHOD', 860, y);

  y += 34;
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px ui-monospace, monospace';
  ctx.fillText(data.receiptNumber || 'IDA-RECEIPT', 96, y);
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(data.paymentDate || new Date().toISOString().slice(0, 10), 540, y);
  ctx.fillText(data.paymentMethod || 'Bank Transfer', 860, y);

  // Divider
  y += 38;
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, y);
  ctx.lineTo(W - 96, y);
  ctx.stroke();

  // Student Details + Optional Passport Portrait
  y += 56;
  const passportImg = await loadImageSafe(data.passportPhotoUrl);
  if (passportImg) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(96, y - 16, 132, 132, 16);
    ctx.clip();
    ctx.drawImage(passportImg, 96, y - 16, 132, 132);
    ctx.restore();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(96, y - 16, 132, 132, 16);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ecfdf5';
    ctx.beginPath();
    ctx.roundRect(96, y - 16, 132, 132, 16);
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#059669';
    ctx.font = '800 40px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      (data.studentName || 'ST').slice(0, 2).toUpperCase(),
      96 + 66,
      y + 62
    );
    ctx.textAlign = 'left';
  }

  const infoX = 264;
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('RECEIVED FROM (STUDENT)', infoX, y + 6);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 32px system-ui, -apple-system, sans-serif';
  ctx.fillText(data.studentName || 'Academy Student', infoX, y + 48);

  ctx.fillStyle = '#475569';
  ctx.font = '500 21px system-ui, -apple-system, sans-serif';
  const contactParts = [
    data.studentUsername ? `@${data.studentUsername}` : '',
    data.studentEmail,
    data.phone,
  ].filter(Boolean);
  ctx.fillText(contactParts.join('  ·  ') || 'Registered Student', infoX, y + 84);

  if (data.studyDuration) {
    ctx.fillStyle = '#047857';
    ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Study Duration: ${data.studyDuration}`, infoX, y + 116);
  }

  // Payment Breakdown Card
  y += 188;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(96, y, W - 192, 310);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.strokeRect(96, y, W - 192, 310);

  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('PROGRAM / TUITION DESCRIPTION', 132, y + 52);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px system-ui, -apple-system, sans-serif';
  const courseLines = wrapCanvasText(
    ctx,
    data.paymentCourse || 'Digital Skills Training Program',
    W - 280
  );
  courseLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, 132, y + 92 + idx * 34);
  });

  // Divider inside card
  ctx.strokeStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(132, y + 165);
  ctx.lineTo(W - 132, y + 165);
  ctx.stroke();

  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('TOTAL AMOUNT PAID (NGN)', 132, y + 225);

  ctx.fillStyle = '#065f46';
  ctx.font = '800 54px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(formatNaira(data.amountPaidNaira), W - 132, y + 245);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#059669';
  ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Currency: Nigerian Naira (₦ / NGN) · Processed by Academy Admin', 132, y + 275);

  // Notes section if provided
  y += 365;
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('OFFICIAL NOTES / REMARKS', 96, y);

  ctx.fillStyle = '#334155';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  const noteLines = wrapCanvasText(
    ctx,
    data.receiptNote || 'Official tuition payment recorded and verified by Intech Digital Academy administration.',
    W - 192
  );
  noteLines.slice(0, 3).forEach((line, idx) => {
    ctx.fillText(line, 96, y + 40 + idx * 32);
  });

  // Footer Signature Area
  const footerY = H - 230;
  ctx.strokeStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(96, footerY);
  ctx.lineTo(W - 96, footerY);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('Authorized Academy Administrator', 96, footerY + 52);
  ctx.fillStyle = '#64748b';
  ctx.font = '500 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Intech Digital Academy · Lagos & Worldwide', 96, footerY + 84);

  ctx.fillStyle = '#059669';
  ctx.font = 'bold 20px ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`REF: ${data.receiptNumber || 'VERIFIED'}`, W - 96, footerY + 52);
  ctx.fillStyle = '#64748b';
  ctx.font = '500 17px system-ui, -apple-system, sans-serif';
  ctx.fillText('Computer-generated official receipt', W - 96, footerY + 84);
  ctx.textAlign = 'left';

  const pngUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = pngUrl;
  const safeName = (data.receiptNumber || data.studentName || 'receipt')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .toLowerCase();
  link.download = `intech-receipt-${safeName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
