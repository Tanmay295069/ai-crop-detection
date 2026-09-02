import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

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
  translations?: {
    en?: {
      diseaseName: string;
      symptoms: string[];
      immediateAction: string;
      organicTreatment: string;
      chemicalTreatment: string;
      preventiveMeasures: string;
    };
    hi?: {
      diseaseName: string;
      symptoms: string[];
      immediateAction: string;
      organicTreatment: string;
      chemicalTreatment: string;
      preventiveMeasures: string;
    };
    mr?: {
      diseaseName: string;
      symptoms: string[];
      immediateAction: string;
      organicTreatment: string;
      chemicalTreatment: string;
      preventiveMeasures: string;
    };
  };
  dosageRecommendation?: {
    acres: number;
    waterLiters: number;
    chemicalGrams: number;
  };
}

const pdfDictionary = {
  en: {
    headerTitle: "KRISHIDRISHTI AI — CROP HEALTH DIAGNOSTIC REPORT",
    subHeader: "Smart India Hackathon 2026 | Problem ID: SIH26131 | Team AI Avengers",
    advisory: "Official Agronomy Advisory",
    reportId: "Report ID",
    issued: "Issued",
    cropInspected: "Crop Inspected",
    analysisEngine: "Analysis Engine",
    severityStatus: "Severity Status",
    confidenceScore: "Confidence Score",
    primaryDiagnosis: "1. PRIMARY DIAGNOSIS & BOTANICAL FINDINGS",
    causalOrganism: "Causal Organism",
    category: "Category",
    symptomsTitle: "Diagnostic Symptoms Observed",
    treatmentProtocol: "2. SCIENTIFIC TREATMENT & REMEDIATION PROTOCOL",
    tier1Badge: "TIER 1",
    tier1Title: "Immediate Emergency Action (Next 24-48 Hours)",
    tier2Badge: "TIER 2",
    tier2Title: "Organic & Bio-Control Remediations",
    tier3Badge: "TIER 3",
    tier3Title: "Chemical Formulations & Spray Dilution",
    tier4Badge: "TIER 4",
    tier4Title: "Preventive Cultural Practices & Long-Term Health",
    dosageTitle: "3. CALCULATED FIELD SPRAY DOSAGE",
    fieldArea: "Field Area",
    waterReq: "Water Requirement",
    activeDose: "Active Formulation Dose",
    helpline: "National Kisan Call Center (Toll-Free): 1800-180-1551",
    footerText: "Computer-generated agronomic advisory based on Google Gemini Vision AI. Consult your local Krishi Vigyan Kendra (KVK) extension officer for region-specific agro-climatic advisories."
  },
  hi: {
    headerTitle: "कृषिदृष्टी AI — फसल स्वास्थ्य निदान एवं उपचार परामर्श",
    subHeader: "स्मार्ट इंडिया हैकाथॉन 2026 | समस्या आईडी: SIH26131 | टीम AI एवेंजर्स",
    advisory: "अधिकृत कृषि परामर्श रिपोर्ट",
    reportId: "रिपोर्ट क्रमांक",
    issued: "दिनांक",
    cropInspected: "जांची गई फसल",
    analysisEngine: "विश्लेषण इंजन",
    severityStatus: "रोग की गंभीरता",
    confidenceScore: "सटीकता (Confidence)",
    primaryDiagnosis: "1. प्राथमिक रोग निदान एवं वानस्पतिक जांच",
    causalOrganism: "रोगकारक जीव",
    category: "प्रकार",
    symptomsTitle: "पत्तियों पर देखे गए मुख्य लक्षण",
    treatmentProtocol: "2. वैज्ञानिक उपचार एवं रोकथाम कार्ययोजना",
    tier1Badge: "चरण 1",
    tier1Title: "तत्काल आपातकालीन कदम (अगले 24-48 घंटे)",
    tier2Badge: "चरण 2",
    tier2Title: "जैविक एवं प्राकृतिक उपचार",
    tier3Badge: "चरण 3",
    tier3Title: "रासायनिक कवकनाशी/कीटनाशी छिड़काव",
    tier4Badge: "चरण 4",
    tier4Title: "दीर्घकालिक बचाव एवं उचित कृषि पद्धतियां",
    dosageTitle: "3. अनुशंसित खेत छिड़काव मात्रा",
    fieldArea: "खेत का क्षेत्रफल",
    waterReq: "पानी की आवश्यकता",
    activeDose: "दवा की अनुशंसित मात्रा",
    helpline: "राष्ट्रीय किसान कॉल सेंटर (टोल-फ्री): 1800-180-1551",
    footerText: "यह रिपोर्ट गूगल जेमिनी विजन एआई आधारित कंप्यूटर जनित वैज्ञानिक सलाह है। क्षेत्रीय कृषि जलवायु अनुशंसाओं हेतु अपने नजदीकी कृषि विज्ञान केंद्र (KVK) से भी परामर्श लें।"
  },
  mr: {
    headerTitle: "कृषिदृष्टी AI — पीक रोग निदान आणि शास्त्रोक्त शेती सल्ला",
    subHeader: "स्मार्ट इंडिया हॅकाथॉन 2026 | समस्या आयडी: SIH26131 | टीम AI अव्हेंजर्स",
    advisory: "अधिकृत कृषी सल्लागार अहवाल",
    reportId: "अहवाल क्रमांक",
    issued: "तारीख",
    cropInspected: "तपासलेले पीक",
    analysisEngine: "तपासणी तंत्रज्ञान",
    severityStatus: "रोगाची तीव्रता",
    confidenceScore: "अचूकता (Confidence)",
    primaryDiagnosis: "1. प्राथमिक रोग निदान व वनस्पती शास्त्रीय निरीक्षण",
    causalOrganism: "रोगकारक घटक",
    category: "रोगाचा प्रकार",
    symptomsTitle: "पानांवर आढळलेली मुख्य लक्षणे",
    treatmentProtocol: "2. शास्त्रोक्त उपचार व उपाययोजना आराखडा",
    tier1Badge: "टप्पा 1",
    tier1Title: "तातडीची आणीबाणी कृती (पुढील २४ ते ४८ तास)",
    tier2Badge: "टप्पा 2",
    tier2Title: "सेंद्रिय व जैविक कीड-रोग नियंत्रण",
    tier3Badge: "टप्पा 3",
    tier3Title: "रासायनिक बुरशीनाशक/कीटकनाशक फवारणी",
    tier4Badge: "टप्पा 4",
    tier4Title: "दीर्घकालीन प्रतिबंधात्मक शेती पद्धती",
    dosageTitle: "3. शेतासाठी फवारणी प्रमाण व औषध मात्रा",
    fieldArea: "शेताचे क्षेत्रफळ",
    waterReq: "पाण्याचे प्रमाण",
    activeDose: "औषधाचे शिफारशीत प्रमाण",
    helpline: "राष्ट्रीय किसान कॉल सेंटर (टोल-फ्री): 1800-180-1551",
    footerText: "हा अहवाल गुगल जेमिनी व्हिजन एआय आधारित संगणकीय वैज्ञानिक सल्ला आहे. अधिक माहितीसाठी आपल्या स्थानिक कृषी विज्ञान केंद्र (KVK) कृषी अधिकाऱ्यांशी संपर्क साधावा."
  }
};

export async function exportDiagnosticPdf(
  data: DiagnosticReportData,
  targetLang: "en" | "hi" | "mr" = "en"
) {
  const dict = pdfDictionary[targetLang] || pdfDictionary.en;
  const localized = data.translations?.[targetLang] || {
    diseaseName: data.diseaseName,
    symptoms: data.symptoms,
    immediateAction: data.immediateAction,
    organicTreatment: data.organicTreatment,
    chemicalTreatment: data.chemicalTreatment,
    preventiveMeasures: data.preventiveMeasures
  };

  // Build clean HTML template for Devanagari & Latin text
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.top = "-9999px";
  container.style.left = "-9999px";
  container.style.width = "794px"; // Standard A4 at 96 DPI
  container.style.backgroundColor = "#ffffff";
  container.style.color = "#111827";
  container.style.fontFamily = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans Devanagari', Arial, sans-serif";
  container.style.padding = "32px";
  container.style.boxSizing = "border-box";
  container.style.lineHeight = "1.5";

  const severityColor = data.severity.toLowerCase().includes("healthy")
    ? "#16a34a"
    : data.severity.toLowerCase().includes("severe") || data.severity.toLowerCase().includes("critical")
    ? "#dc2626"
    : "#d97706";

  container.innerHTML = `
    <div style="border-bottom: 2px solid #143823; padding-bottom: 16px; margin-bottom: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
          <h1 style="font-size: 20px; font-weight: 800; color: #143823; margin: 0; letter-spacing: -0.5px;">
            ${dict.headerTitle}
          </h1>
          <p style="font-size: 11px; color: #4b5563; margin: 4px 0 0 0;">
            ${dict.subHeader}
          </p>
        </div>
        <div style="text-align: right; font-size: 11px; color: #4b5563; font-family: monospace;">
          <div><strong>${dict.reportId}:</strong> ${data.reportId}</div>
          <div><strong>${dict.issued}:</strong> ${data.timestamp}</div>
        </div>
      </div>
    </div>

    <!-- Metadata Card -->
    <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px; margin-bottom: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 12px;">
      <div>
        <div><span style="color: #64748b;">${dict.cropInspected}:</span> <strong>${data.cropName}</strong></div>
        <div style="margin-top: 4px;"><span style="color: #64748b;">${dict.analysisEngine}:</span> <strong>Google Gemini 3.5 Flash-Lite Vision</strong></div>
      </div>
      <div>
        <div><span style="color: #64748b;">${dict.severityStatus}:</span> <strong style="color: ${severityColor}; text-transform: uppercase;">${data.severity}</strong></div>
        <div style="margin-top: 4px;"><span style="color: #64748b;">${dict.confidenceScore}:</span> <strong>${data.confidence}% Verified</strong></div>
      </div>
    </div>

    <!-- 1. Diagnosis Section -->
    <div style="margin-bottom: 22px;">
      <div style="border-left: 4px solid #143823; padding-left: 10px; margin-bottom: 10px;">
        <h2 style="font-size: 13px; font-weight: 700; color: #143823; margin: 0; text-transform: uppercase;">
          ${dict.primaryDiagnosis}
        </h2>
      </div>
      <div style="font-size: 18px; font-weight: 800; color: #111827;">
        ${localized.diseaseName || data.diseaseName}
      </div>
      <div style="font-size: 12px; font-style: italic; color: #64748b; margin-top: 2px;">
        ${dict.causalOrganism}: ${data.scientificName} · ${dict.category}: ${data.pathogenType}
      </div>

      <div style="margin-top: 10px;">
        <div style="font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; margin-bottom: 6px;">
          ${dict.symptomsTitle}:
        </div>
        <ul style="margin: 0; padding-left: 18px; font-size: 12px; color: #334155;">
          ${(localized.symptoms || data.symptoms).map((s: string) => `<li style="margin-bottom: 3px;">${s}</li>`).join("")}
        </ul>
      </div>
    </div>

    <!-- 2. Treatment Protocols -->
    <div style="margin-bottom: 20px;">
      <div style="border-left: 4px solid #143823; padding-left: 10px; margin-bottom: 12px;">
        <h2 style="font-size: 13px; font-weight: 700; color: #143823; margin: 0; text-transform: uppercase;">
          ${dict.treatmentProtocol}
        </h2>
      </div>

      <!-- Tier 1 -->
      <div style="border: 1px solid #fecaca; background-color: #fef2f2; border-radius: 6px; padding: 10px 12px; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
          <span style="background-color: #dc2626; color: #ffffff; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">${dict.tier1Badge}</span>
          <strong style="font-size: 11px; color: #991b1b;">${dict.tier1Title}</strong>
        </div>
        <div style="font-size: 11.5px; color: #334155; line-height: 1.4;">
          ${localized.immediateAction || data.immediateAction}
        </div>
      </div>

      <!-- Tier 2 -->
      <div style="border: 1px solid #bbf7d0; background-color: #f0fdf4; border-radius: 6px; padding: 10px 12px; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
          <span style="background-color: #16a34a; color: #ffffff; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">${dict.tier2Badge}</span>
          <strong style="font-size: 11px; color: #166534;">${dict.tier2Title}</strong>
        </div>
        <div style="font-size: 11.5px; color: #334155; line-height: 1.4;">
          ${localized.organicTreatment || data.organicTreatment}
        </div>
      </div>

      <!-- Tier 3 -->
      <div style="border: 1px solid #fed7aa; background-color: #fff7ed; border-radius: 6px; padding: 10px 12px; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
          <span style="background-color: #ea580c; color: #ffffff; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">${dict.tier3Badge}</span>
          <strong style="font-size: 11px; color: #9a3412;">${dict.tier3Title}</strong>
        </div>
        <div style="font-size: 11.5px; color: #334155; line-height: 1.4;">
          ${localized.chemicalTreatment || data.chemicalTreatment}
        </div>
      </div>

      <!-- Tier 4 -->
      <div style="border: 1px solid #e2e8f0; background-color: #f8fafc; border-radius: 6px; padding: 10px 12px;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
          <span style="background-color: #475569; color: #ffffff; font-size: 9px; font-weight: 800; padding: 2px 6px; border-radius: 4px;">${dict.tier4Badge}</span>
          <strong style="font-size: 11px; color: #334155;">${dict.tier4Title}</strong>
        </div>
        <div style="font-size: 11.5px; color: #334155; line-height: 1.4;">
          ${localized.preventiveMeasures || data.preventiveMeasures}
        </div>
      </div>
    </div>

    <!-- 3. Dosage Recommendations if available -->
    ${
      data.dosageRecommendation
        ? `
    <div style="margin-bottom: 20px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px;">
      <div style="font-size: 11px; font-weight: 700; color: #143823; text-transform: uppercase; margin-bottom: 6px;">
        ${dict.dosageTitle} (${data.dosageRecommendation.acres} Acres)
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 12px; color: #334155;">
        <div><strong>${dict.waterReq}:</strong> ${data.dosageRecommendation.waterLiters} Liters</div>
        <div><strong>${dict.activeDose}:</strong> ~${data.dosageRecommendation.chemicalGrams} g / ml</div>
      </div>
    </div>
    `
        : ""
    }

    <!-- Footer & Helpline -->
    <div style="border-top: 1px solid #e2e8f0; padding-top: 14px; margin-top: auto; display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #64748b;">
      <div>
        <strong>${dict.helpline}</strong>
        <div style="margin-top: 2px; font-size: 9px;">${dict.footerText}</div>
      </div>
      <div style="text-align: right; font-family: monospace; font-size: 9px;">
        KRISHIDRISHTI AI VERIFIED
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff"
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, Math.min(pdfHeight, 297));
    pdf.save(`KrishiDrishti_${targetLang.toUpperCase()}_${data.reportId}.pdf`);
  } catch (error) {
    console.error("PDF generation error:", error);
    // Fallback: standard vector PDF for Latin characters
    const doc = new jsPDF();
    doc.text(`KrishiDrishti Diagnosis Report - ${data.reportId}`, 15, 20);
    doc.text(`Disease: ${localized.diseaseName || data.diseaseName}`, 15, 30);
    doc.text(`Immediate Action: ${localized.immediateAction || data.immediateAction}`, 15, 40);
    doc.save(`KrishiDrishti_${targetLang.toUpperCase()}_${data.reportId}.pdf`);
  } finally {
    document.body.removeChild(container);
  }
}
