import jsPDF from 'jspdf';
import { TrueReviewResults } from '@/types';
import { slugify } from './utils';

export function exportResultsPDF(results: TrueReviewResults): void {
  const doc = new jsPDF();
  const { analysis, roadmap, product, timestamp } = results;
  let y = 20;

  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('TrueReview -- Product Trust Report', 20, y);
  y += 12;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Product: ${product}`, 20, y);
  y += 8;
  doc.text(`Generated: ${new Date(timestamp).toLocaleDateString()}`, 20, y);
  y += 14;

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(`Trust Score: ${analysis.trust_score}/100`, 20, y);
  y += 8;
  doc.text(`Recommendation: ${roadmap.buy_recommendation}`, 20, y);
  y += 14;

  doc.setFontSize(13);
  doc.text('Overall Verdict', 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  const verdictLines = doc.splitTextToSize(analysis.overall_verdict, 170);
  doc.text(verdictLines, 20, y);
  y += verdictLines.length * 7 + 10;

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Red Flags Detected', 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  analysis.red_flags.forEach((flag) => {
    doc.text(`• ${flag}`, 24, y);
    y += 7;
  });
  y += 6;

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Hidden Complaints', 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  analysis.hidden_complaints.forEach((c) => {
    doc.text(`• ${c}`, 24, y);
    y += 7;
  });
  y += 6;

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Better Alternatives', 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  roadmap.better_alternatives.forEach((alt) => {
    doc.text(`• ${alt}`, 24, y);
    y += 7;
  });
  y += 6;

  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Questions To Ask Before Buying', 20, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  roadmap.questions_to_ask_before_buying.forEach((q) => {
    doc.text(`• ${q}`, 24, y);
    y += 7;
  });

  const filename = `truereview-${slugify(product)}-${Date.now()}.pdf`;
  doc.save(filename);
}
