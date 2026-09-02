import { jsPDF } from "jspdf";

export interface DiagnosticReportData {
  reportId: string;
  timestamp: string;
  cropName: string;
  diseaseName: string;
  scientificName: string;
  confidence: number;
  severity: string;
  pathogenType: string;
  symptoms: string[];
  immediateAction: string;
  organicTreatment: string;
  chemicalTreatment: string;
  preventiveMeasures: string;
  dosageRecommendation?: {
    acres: number;
    waterLiters: number;
    chemicalGrams: number;
  };
}

export function exportDiagnosticPdf(data: DiagnosticReportData) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // 1. Header Banner
  doc.setFillColor(15, 56, 34); // #0F3822 Deep Forest Green
  doc.rect(0, 0, pageWidth, 28, "F");

  // Header Title
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("KRISHIDRISHTI AI - CROP HEALTH DIAGNOSTIC REPORT", margin, 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Smart India Hackathon 2026  |  Problem ID: SIH26131  |  Team AI Avengers", margin, 18);
  doc.text(`Official Agronomy Advisory  |  Report ID: ${data.reportId}  |  Issued: ${data.timestamp}`, margin, 23);

  y = 36;

  // 2. Metadata Box
  doc.setFillColor(243, 247, 244); // Light sage tint
  doc.setDrawColor(200, 220, 205);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, "FD");

  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);

  // Left col
  doc.setFont("helvetica", "bold");
  doc.text("Crop Inspected:", margin + 4, y + 7);
  doc.setFont("helvetica", "normal");
  doc.text(data.cropName, margin + 35, y + 7);

  doc.setFont("helvetica", "bold");
  doc.text("Analysis Engine:", margin + 4, y + 14);
  doc.setFont("helvetica", "normal");
  doc.text("Gemini Vision AI (Deep Spectral)", margin + 35, y + 14);

  // Right col
  doc.setFont("helvetica", "bold");
  doc.text("Severity Status:", margin + 105, y + 7);
  
  // Severity color
  if (data.severity.toLowerCase().includes("healthy")) {
    doc.setTextColor(16, 185, 129); // Green
  } else if (data.severity.toLowerCase().includes("severe") || data.severity.toLowerCase().includes("critical")) {
    doc.setTextColor(220, 38, 38); // Red
  } else {
    doc.setTextColor(217, 119, 6); // Amber
  }
  doc.setFont("helvetica", "bold");
  doc.text(data.severity.toUpperCase(), margin + 138, y + 7);

  doc.setTextColor(30, 41, 59);
  doc.text("Confidence Score:", margin + 105, y + 14);
  doc.setFont("helvetica", "normal");
  doc.text(`${data.confidence}% Verified`, margin + 138, y + 14);

  y += 30;

  // Helper function for section headers
  const renderSectionHeader = (title: string, topY: number) => {
    doc.setFillColor(16, 185, 129); // Accent Emerald
    doc.rect(margin, topY - 1, 3, 6, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 56, 34);
    doc.text(title, margin + 6, topY + 4);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, topY + 7, pageWidth - margin, topY + 7);
    return topY + 12;
  };

  // 3. Primary Identification
  y = renderSectionHeader("1. PRIMARY DIAGNOSIS & BOTANICAL FINDINGS", y);

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 56, 34);
  doc.text(data.diseaseName, margin + 4, y);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(100, 116, 139);
  doc.text(`Causal Organism: ${data.scientificName}  |  Category: ${data.pathogenType}`, margin + 4, y + 5);

  y += 12;

  // Symptoms
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(51, 65, 85);
  doc.text("Diagnostic Symptoms Observed:", margin + 4, y);
  y += 4;

  doc.setFont("helvetica", "normal");
  data.symptoms.forEach((symptom) => {
    const lines = doc.splitTextToSize(`•  ${symptom}`, contentWidth - 8);
    doc.text(lines, margin + 6, y);
    y += lines.length * 4.2;
  });

  y += 4;

  // 4. Action Protocol Tiers
  y = renderSectionHeader("2. SCIENTIFIC TREATMENT & REMEDIATION PROTOCOL", y);

  const drawProtocolCard = (badge: string, title: string, text: string, boxY: number, color: [number, number, number]) => {
    const textLines = doc.splitTextToSize(text, contentWidth - 12);
    const boxHeight = Math.max(16, textLines.length * 4.2 + 9);

    // Check page overflow
    if (boxY + boxHeight > pageHeight - 25) {
      doc.addPage();
      boxY = margin + 5;
    }

    doc.setFillColor(250, 250, 250);
    doc.setDrawColor(color[0], color[1], color[2]);
    doc.setLineWidth(0.4);
    doc.roundedRect(margin, boxY, contentWidth, boxHeight, 2, 2, "FD");

    // Badge
    doc.setFillColor(color[0], color[1], color[2]);
    doc.roundedRect(margin + 4, boxY + 3, 22, 5, 1, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(badge, margin + 6, boxY + 6.5);

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(color[0], color[1], color[2]);
    doc.text(title, margin + 29, boxY + 6.5);

    // Body
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(textLines, margin + 6, boxY + 12);

    return boxY + boxHeight + 4;
  };

  y = drawProtocolCard("TIER 1", "Immediate Emergency Action (Next 24-48 Hours)", data.immediateAction, y, [185, 28, 28]);
  y = drawProtocolCard("TIER 2", "Organic & Biological Formulations", data.organicTreatment, y, [16, 185, 129]);
  y = drawProtocolCard("TIER 3", "Recommended Chemical Spray & Active Ingredients", data.chemicalTreatment, y, [37, 99, 235]);
  y = drawProtocolCard("TIER 4", "Cultural Practices & Future Crop Cycle Prevention", data.preventiveMeasures, y, [107, 114, 128]);

  // 5. Dosage Table if available
  if (data.dosageRecommendation) {
    if (y > pageHeight - 40) {
      doc.addPage();
      y = margin + 5;
    }
    y = renderSectionHeader("3. FIELD SPRAY DOSAGE ESTIMATE", y);
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(margin, y, contentWidth, 14, 2, 2, "F");
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 41, 59);
    doc.text(`Field Area: ${data.dosageRecommendation.acres} Acre(s)`, margin + 5, y + 8);
    doc.text(`Estimated Water: ${data.dosageRecommendation.waterLiters} Liters`, margin + 65, y + 8);
    doc.text(`Chemical Dose: ${data.dosageRecommendation.chemicalGrams} g/ml`, margin + 125, y + 8);
    y += 18;
  }

  // 6. Footer & Helpline
  const footerY = pageHeight - 14;
  doc.setFillColor(241, 245, 249);
  doc.rect(0, footerY - 4, pageWidth, 18, "F");

  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 56, 34);
  doc.text("Government of India - Kisan Call Center (Toll-Free): 1800-180-1551", margin, footerY + 1);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text("Report generated by KrishiDrishti AI for field evaluation. Comply with local state agriculture guidelines.", margin, footerY + 6);

  // Save the PDF
  const filename = `KrishiDrishti_${data.cropName}_${data.reportId}.pdf`.replace(/\s+/g, "_");
  doc.save(filename);
}
