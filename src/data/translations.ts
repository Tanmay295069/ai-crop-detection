export type Language = 'en' | 'hi' | 'mr';

export interface Translations {
  appName: string;
  tagline: string;
  problemIdBadge: string;
  teamBadge: string;
  selectCrop: string;
  selectCropPlaceholder: string;
  uploadTitle: string;
  uploadDesc: string;
  dragDropText: string;
  browseFiles: string;
  cameraCapture: string;
  sampleImagesTitle: string;
  sampleImagesSubtitle: string;
  analyzeButton: string;
  analyzingButton: string;
  resetButton: string;
  listenAudio: string;
  stopAudio: string;
  exportPdf: string;
  dosageCalculator: string;
  calculatorTitle: string;
  farmArea: string;
  acres: string;
  gunthas: string;
  calculate: string;
  waterRequired: string;
  sprayVolume: string;
  resultsTitle: string;
  diagnosisSummary: string;
  confidenceScore: string;
  severityLevel: string;
  pathogenType: string;
  symptomsObserved: string;
  tabImmediate: string;
  tabOrganic: string;
  tabChemical: string;
  tabPrevention: string;
  healthyStatus: string;
  healthyAdvice: string;
  offlineNotice: string;
  kisanCallCenter: string;
  helplineNumber: string;
  allCrops: { [key: string]: string };
  severityLabels: { [key: string]: string };
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "KrishiDrishti AI",
    tagline: "Instant Crop Disease Diagnosis & Actionable Agronomy Advisory",
    problemIdBadge: "SIH26131",
    teamBadge: "Team AI Avengers",
    selectCrop: "1. Select Crop to Inspect",
    selectCropPlaceholder: "Choose crop (Crop-Specific Filter)...",
    uploadTitle: "2. Provide Leaf Photo",
    uploadDesc: "Capture a clear close-up of the affected leaf or fruit in natural daylight.",
    dragDropText: "Drag & drop leaf photo here, or",
    browseFiles: "Browse Image",
    cameraCapture: "Snap with Camera",
    sampleImagesTitle: "Quick Test: Preset Field Samples",
    sampleImagesSubtitle: "Click any sample leaf below to test detection instantly without uploading:",
    analyzeButton: "Diagnose Crop Disease",
    analyzingButton: "Analyzing with Gemini Vision...",
    resetButton: "New Scan",
    listenAudio: "Listen Audio Advisory",
    stopAudio: "Stop Audio",
    exportPdf: "Download PDF Agronomy Report",
    dosageCalculator: "Fungicide / Spray Dosage Calculator",
    calculatorTitle: "Field Spray & Chemical Dosage Calculator",
    farmArea: "Field Area",
    acres: "Acres",
    gunthas: "Gunthas (R)",
    calculate: "Calculate Required Spray Volume",
    waterRequired: "Water Required",
    sprayVolume: "Recommended Chemical Quantity",
    resultsTitle: "AI Diagnosis & Agronomy Protocol",
    diagnosisSummary: "Disease Identification",
    confidenceScore: "Confidence Level",
    severityLevel: "Severity Stage",
    pathogenType: "Pathogen Classification",
    symptomsObserved: "Visual Symptoms Detected",
    tabImmediate: "Immediate Action (24-48h)",
    tabOrganic: "Organic & Bio-Control",
    tabChemical: "Chemical Spray & Dosage",
    tabPrevention: "Future Prevention & Cultural",
    healthyStatus: "Crop Appears Vigorous & Healthy!",
    healthyAdvice: "No severe fungal, bacterial, or pest symptoms were detected. Continue regular irrigation, balanced NPK nutrition, and proactive organic neem sprays.",
    offlineNotice: "Direct AI Studio API configured. High-reliability mode active.",
    kisanCallCenter: "Kisan Call Center (Toll-Free Government Helpline)",
    helplineNumber: "1800-180-1551",
    allCrops: {
      auto: "Auto-detect Crop",
      tomato: "Tomato (टमाटर / टोमॅटो)",
      potato: "Potato (आलू / बटाटा)",
      rice: "Rice / Paddy (चावल / भात / धान)",
      wheat: "Wheat (गेहूं / गहू)",
      cotton: "Cotton (कपास / कापूस)",
      corn: "Corn / Maize (मक्का / मका)",
      sugarcane: "Sugarcane (गन्ना / ऊस)",
      apple: "Apple (सेब / सफरचंद)",
      grape: "Grape (अंगूर / द्राक्ष)",
      chili: "Chili / Pepper (मिर्च / मिरची)"
    },
    severityLabels: {
      healthy: "Healthy (सुरक्षित)",
      low: "Mild / Early Stage (प्रारंभिक)",
      moderate: "Moderate Warning (मध्यम)",
      severe: "Severe Outbreak (गंभीर)",
      critical: "Critical Alert (तातडीचा धोका)"
    }
  },
  hi: {
    appName: "कृषिदृष्टी AI (KrishiDrishti)",
    tagline: "त्वरित फसल रोग निदान एवं सटीक कृषि उपचार परामर्श",
    problemIdBadge: "SIH26131",
    teamBadge: "टीम AI एवेंजर्स",
    selectCrop: "१. निरीक्षण हेतु फसल चुनें",
    selectCropPlaceholder: "फसल चुनें (फसल-विशिष्ट फिल्टर)...",
    uploadTitle: "२. पौधे की पत्ती का फोटो दें",
    uploadDesc: "प्रभावित पत्ती या फल की प्राकृतिक रोशनी में साफ तस्वीर खींचें या अपलोड करें।",
    dragDropText: "पत्ती की तस्वीर यहाँ खींचकर लाएँ, या",
    browseFiles: "गैलरी से चुनें",
    cameraCapture: "कैमरा से फोटो लें",
    sampleImagesTitle: "त्वरित परीक्षण: नमूना पत्तियां",
    sampleImagesSubtitle: "बिना फोटो अपलोड किए तुरंत परीक्षण के लिए नीचे दिए गए किसी भी पत्ते पर क्लिक करें:",
    analyzeButton: "फसल रोग का निदान करें",
    analyzingButton: "Gemini AI विश्लेषण कर रहा है...",
    resetButton: "नई जांच करें",
    listenAudio: "ऑडियो में सलाह सुनें",
    stopAudio: "ऑडियो रोकें",
    exportPdf: "पीडीएफ रिपोर्ट डाउनलोड करें",
    dosageCalculator: "कीटनाशक / दवा मात्रा कैलकुलेटर",
    calculatorTitle: "खेत हेतु छिड़काव एवं दवा मात्रा कैलकुलेटर",
    farmArea: "खेत का क्षेत्रफल",
    acres: "एकड़ (Acres)",
    gunthas: "गुंठा",
    calculate: "आवश्यक मात्रा की गणना करें",
    waterRequired: "आवश्यक पानी",
    sprayVolume: "अनुशंसित दवा की मात्रा",
    resultsTitle: "AI निदान एवं उपचार योजना",
    diagnosisSummary: "पहचाना गया रोग",
    confidenceScore: "सटीकता (विश्वास स्कोर)",
    severityLevel: "रोग की गंभीरता",
    pathogenType: "रोग कारक (Pathogen)",
    symptomsObserved: "देखे गए मुख्य लक्षण",
    tabImmediate: "तत्काल कदम (24-48 घंटे)",
    tabOrganic: "जैविक उपचार",
    tabChemical: "रासायनिक छिड़काव व दवा",
    tabPrevention: "भविष्य हेतु बचाव",
    healthyStatus: "फसल पूरी तरह स्वस्थ एवं हरी-भरी है!",
    healthyAdvice: "पत्ती पर किसी भी गंभीर रोग या कीट का संक्रमण नहीं पाया गया है। संतुलित खाद, समय पर सिंचाई और नियमित नीम तेल का छिड़काव जारी रखें।",
    offlineNotice: "प्रत्यक्ष AI स्टूडियो API सक्रिय। उच्च विश्वसनीयता मोड चालू।",
    kisanCallCenter: "किसान कॉल सेंटर (टोल-फ्री सरकारी हेल्पलाइन)",
    helplineNumber: "1800-180-1551",
    allCrops: {
      auto: "स्वचालित पहचान (Auto-detect)",
      tomato: "टमाटर (Tomato)",
      potato: "आलू (Potato)",
      rice: "धान / चावल (Paddy/Rice)",
      wheat: "गेहूं (Wheat)",
      cotton: "कपास (Cotton)",
      corn: "मक्का (Corn/Maize)",
      sugarcane: "गन्ना (Sugarcane)",
      apple: "सेब (Apple)",
      grape: "अंगूर (Grape)",
      chili: "मिर्च (Chili)"
    },
    severityLabels: {
      healthy: "स्वस्थ (Healthy)",
      low: "हल्का / प्रारंभिक (Mild)",
      moderate: "मध्यम स्तर (Moderate)",
      severe: "गंभीर प्रकोप (Severe)",
      critical: "अत्यधिक गंभीर (Critical)"
    }
  },
  mr: {
    appName: "कृषिदृष्टी AI (KrishiDrishti)",
    tagline: "झटपट पीक रोग निदान आणि शास्त्रोक्त शेती सल्लागार",
    problemIdBadge: "SIH26131",
    teamBadge: "टीम AI अ‍ॅव्हेंजर्स",
    selectCrop: "१. तपासणीसाठी पीक निवडा",
    selectCropPlaceholder: "पीक निवडा (पीक-विशिष्ट फिल्टर)...",
    uploadTitle: "२. बाधित पानाचा फोटो द्या",
    uploadDesc: "रोगट पानाचा किंवा फळाचा दिवसाच्या उजेडात स्पष्ट फोटो काढा किंवा अपलोड करा.",
    dragDropText: "पानाचा फोटो येथे ड्रॅग करा, किंवा",
    browseFiles: "फाइल निवडा",
    cameraCapture: "कॅमेऱ्याने फोटो घ्या",
    sampleImagesTitle: "झटपट चाचणी: नमुना पाने",
    sampleImagesSubtitle: "अपलोड न करता थेट चाचणीसाठी खालील कोणत्याही पानावर क्लिक करा:",
    analyzeButton: "पीक रोगाचे निदान करा",
    analyzingButton: "Gemini AI तपासणी करत आहे...",
    resetButton: "नवीन तपासणी",
    listenAudio: "मराठीत सल्ला ऐका (ऑडिओ)",
    stopAudio: "ऑडिओ थांबवा",
    exportPdf: "पीडीएफ अहवाल डाऊनलोड करा",
    dosageCalculator: "औषध फवारणी प्रमाण गणक",
    calculatorTitle: "फवारणी पाणी व औषध प्रमाण गणक",
    farmArea: "शेताचे क्षेत्रफळ",
    acres: "एकर (Acre)",
    gunthas: "गुंठे (Guntha)",
    calculate: "फवारणीचे प्रमाण काढा",
    waterRequired: "लागणारे पाणी",
    sprayVolume: "लागणारे औषध प्रमाण",
    resultsTitle: "AI रोग निदान आणि उपाययोजना",
    diagnosisSummary: "ओळखलेला रोग",
    confidenceScore: "तपासणी अचूकता",
    severityLevel: "रोगाची तीव्रता",
    pathogenType: "रोगाचा प्रकार (Pathogen)",
    symptomsObserved: "दिसलेली मुख्य लक्षणे",
    tabImmediate: "तातडीची कृती (२४-४८ तास)",
    tabOrganic: "सेंद्रिय व जैविक उपाय",
    tabChemical: "रासायनिक फवारणी व प्रमाण",
    tabPrevention: "भविष्यातील प्रतिबंधक उपाय",
    healthyStatus: "पीक निरोगी आणि उत्तम स्थितीत आहे!",
    healthyAdvice: "पानावर कोणताही गंभीर बुरशी किंवा कीड प्रादुर्भाव आढळलेला नाही. वेळेवर पाणी, संतुलित खत व्यवस्थापन आणि निंबोळी अर्काची फवारणी चालू ठेवा.",
    offlineNotice: "थेट AI स्टुडिओ API जोडलेले आहे. अखंड कार्यरत प्रणाली.",
    kisanCallCenter: "किसान कॉल सेंटर (शासकीय टोल-फ्री क्रमांक)",
    helplineNumber: "१८००-१८०-१५५१",
    allCrops: {
      auto: "स्वयं-ओळख (Auto-detect)",
      tomato: "टोमॅटो (Tomato)",
      potato: "बटाटा (Potato)",
      rice: "भात / धान (Rice/Paddy)",
      wheat: "गहू (Wheat)",
      cotton: "कापूस (Cotton)",
      corn: "मका (Corn/Maize)",
      sugarcane: "ऊस (Sugarcane)",
      apple: "सफरचंद (Apple)",
      grape: "द्राक्ष (Grape)",
      chili: "मिरची (Chili)"
    },
    severityLabels: {
      healthy: "उत्कृष्ट निरोगी (Healthy)",
      low: "सुरुवातीचा टप्पा (Mild)",
      moderate: "मध्यम प्रादुर्भाव (Moderate)",
      severe: "गंभीर नुकसान (Severe)",
      critical: "तातडीचा धोका (Critical)"
    }
  }
};
