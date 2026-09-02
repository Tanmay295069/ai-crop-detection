"use client";

import React, { useState, useRef, useEffect, useTransition } from "react";
import {
  Upload,
  Camera,
  RotateCcw,
  Volume2,
  VolumeX,
  FileDown,
  Calculator,
  AlertCircle,
  CheckCircle2,
  WifiOff,
  Phone,
  Sun,
  Moon,
  Sparkles,
  ChevronDown,
  RefreshCw,
  ArrowRight
} from "lucide-react";
import { translations, Language } from "@/data/translations";
import { sampleCrops, SampleCrop } from "@/data/samples";
import { exportDiagnosticPdf, DiagnosticReportData } from "@/utils/pdfExport";
import { validateImageFile, optimizeAndValidateImage } from "@/utils/imageOptimizer";

interface LocalizedData {
  diseaseName: string;
  symptoms: string[];
  immediateAction: string;
  organicTreatment: string;
  chemicalTreatment: string;
  preventiveMeasures: string;
  audioSummary?: string;
}

interface AnalysisResult {
  cropIdentified: string;
  diseaseName: string;
  scientificName: string;
  isHealthy: boolean;
  confidence: number;
  severity: "healthy" | "low" | "moderate" | "severe" | "critical";
  pathogenType: string;
  symptoms: string[];
  immediateAction: string;
  organicTreatment: string;
  chemicalTreatment: string;
  preventiveMeasures: string;
  audioSummary: string;
  translations?: {
    en?: LocalizedData;
    hi?: LocalizedData;
    mr?: LocalizedData;
  };
}

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedCrop, setSelectedCrop] = useState<string>("auto");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [resultSource, setResultSource] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"immediate" | "organic" | "chemical" | "prevention">("immediate");
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [showCalculator, setShowCalculator] = useState<boolean>(false);
  const [areaInput, setAreaInput] = useState<number>(1);
  const [areaUnit, setAreaUnit] = useState<"acres" | "gunthas">("acres");

  // Language Transition Loader State
  const [isLanguageTransitioning, setIsLanguageTransitioning] = useState<boolean>(false);
  const [transitionTargetLang, setTransitionTargetLang] = useState<string>("");

  // PDF dropdown state
  const [showPdfMenu, setShowPdfMenu] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const pdfMenuRef = useRef<HTMLDivElement>(null);

  const t = translations[lang];

  // Browser state, theme, and session restoration
  useEffect(() => {
    const savedTheme = localStorage.getItem("krishidrishti_theme") as "dark" | "light";
    if (savedTheme) {
      setTheme(savedTheme);
    }

    const savedLang = localStorage.getItem("krishidrishti_lang") as Language;
    if (savedLang && ["en", "hi", "mr"].includes(savedLang)) {
      setLang(savedLang);
    }

    try {
      const savedSession = sessionStorage.getItem("krishidrishti_session");
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed.result) {
          setResult(parsed.result);
          setResultSource(parsed.source || "restored-session");
          setSelectedCrop(parsed.crop || "auto");
          setImagePreview(parsed.image || null);
          setSelectedSampleId(parsed.sampleId || null);

          // If language was also saved in session, apply proper translation
          const activeLanguage = savedLang || parsed.lang || "en";
          if (parsed.result.translations && parsed.result.translations[activeLanguage]) {
            const loc = parsed.result.translations[activeLanguage];
            setResult({
              ...parsed.result,
              diseaseName: loc.diseaseName || parsed.result.diseaseName,
              symptoms: loc.symptoms || parsed.result.symptoms,
              immediateAction: loc.immediateAction || parsed.result.immediateAction,
              organicTreatment: loc.organicTreatment || parsed.result.organicTreatment,
              chemicalTreatment: loc.chemicalTreatment || parsed.result.chemicalTreatment,
              preventiveMeasures: loc.preventiveMeasures || parsed.result.preventiveMeasures,
              audioSummary: loc.audioSummary || parsed.result.audioSummary
            });
          }
        }
      }
    } catch (err) {
      console.warn("Storage parse fallback:", err);
    }

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    if (!navigator.onLine) setIsOffline(true);

    const handlePopState = (e: PopStateEvent) => {
      if (e.state?.view === "report" && e.state.result) {
        setResult(e.state.result);
        setSelectedCrop(e.state.crop || "auto");
      } else if (e.state?.view === "scan") {
        setResult(null);
      }
    };
    window.addEventListener("popstate", handlePopState);

    // Close PDF dropdown on outside click
    const handleClickOutside = (e: MouseEvent) => {
      if (pdfMenuRef.current && !pdfMenuRef.current.contains(e.target as Node)) {
        setShowPdfMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("krishidrishti_theme", newTheme);
  };

  // Persist session with full translation cache
  useEffect(() => {
    if (result && imagePreview) {
      try {
        sessionStorage.setItem(
          "krishidrishti_session",
          JSON.stringify({
            result,
            crop: selectedCrop,
            source: resultSource,
            image: imagePreview,
            sampleId: selectedSampleId,
            lang
          })
        );
      } catch (err) {
        console.warn("Session storage limit reached:", err);
      }
    }
  }, [result, selectedCrop, resultSource, imagePreview, selectedSampleId, lang]);

  // Language selection with Professional Transition Loader & Session Caching
  const handleSetLang = (newLang: Language) => {
    if (newLang === lang) return;

    // Trigger subtle transition spinner
    const targetName = newLang === "hi" ? "हिंदी" : newLang === "mr" ? "मराठी" : "English";
    setTransitionTargetLang(targetName);
    setIsLanguageTransitioning(true);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }

    // Apply translation with a brief smooth transition delay (~220ms)
    setTimeout(() => {
      setLang(newLang);
      localStorage.setItem("krishidrishti_lang", newLang);

      // Dynamically translate active diagnosis if translations exist in session cache
      if (result && result.translations) {
        const loc = result.translations[newLang] || result.translations.en;
        if (loc) {
          setResult((prev) => {
            if (!prev) return null;
            return {
              ...prev,
              diseaseName: loc.diseaseName || prev.diseaseName,
              symptoms: loc.symptoms || prev.symptoms,
              immediateAction: loc.immediateAction || prev.immediateAction,
              organicTreatment: loc.organicTreatment || prev.organicTreatment,
              chemicalTreatment: loc.chemicalTreatment || prev.chemicalTreatment,
              preventiveMeasures: loc.preventiveMeasures || prev.preventiveMeasures,
              audioSummary: loc.audioSummary || prev.audioSummary
            };
          });
        }
      }

      setIsLanguageTransitioning(false);
    }, 220);
  };

  // Sample Selection (Real PlantVillage Photos)
  const handleSelectSample = (sample: SampleCrop) => {
    setSelectedSampleId(sample.id);
    setSelectedCrop(sample.cropKey);
    setImagePreview(sample.imageData || sample.imageUrl);
    setErrorMessage(null);
    setResult(null);
  };

  // File Upload Handling
  const handleFile = async (file: File) => {
    setErrorMessage(null);
    setResult(null);
    setSelectedSampleId(null);

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error || "Please select a valid image.");
      return;
    }

    try {
      const optimized = await optimizeAndValidateImage(file, 1280, 0.85);
      setImagePreview(optimized.dataUrl);
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMessage(error.message || "Failed to process photo.");
    }
  };

  // Run Analysis
  const handleAnalyze = async () => {
    if (!imagePreview) {
      setErrorMessage("Please select or upload a leaf photograph.");
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage(null);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: imagePreview,
          crop: selectedCrop,
          language: lang
        })
      });

      const resJson = await response.json();
      if (response.ok && resJson.success) {
        setResult(resJson.data);
        setResultSource(resJson.source);

        window.history.pushState(
          { view: "report", crop: selectedCrop, result: resJson.data },
          "",
          `?crop=${selectedCrop}`
        );

        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        throw new Error(resJson.error || "Diagnosis failed. Please retry.");
      }
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMessage(error.message || "Unable to analyze photo. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Audio Speech Playback
  const handleToggleSpeech = () => {
    if (!result || typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const text = result.audioSummary || `${result.diseaseName}. ${result.immediateAction}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    utterance.rate = 0.95;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  // PDF Export with Language Selection
  const handleExportPdf = async (pdfLang: Language) => {
    if (!result) return;
    setShowPdfMenu(false);
    setIsExportingPdf(true);

    try {
      const effectiveAcres = areaUnit === "acres" ? areaInput : areaInput * 0.025;
      const waterLiters = Math.round(effectiveAcres * 200);
      const chemicalGrams = Math.round(waterLiters * 2.5);

      const reportData: DiagnosticReportData = {
        reportId: Math.random().toString(36).substring(2, 8).toUpperCase(),
        timestamp: new Date().toLocaleString(),
        cropName: result.cropIdentified || t.allCrops[selectedCrop] || selectedCrop,
        diseaseName: result.diseaseName,
        scientificName: result.scientificName || "Pathogen identification",
        confidence: result.confidence,
        severity: result.severity,
        pathogenType: result.pathogenType || "Pathology",
        symptoms: result.symptoms || [],
        immediateAction: result.immediateAction,
        organicTreatment: result.organicTreatment,
        chemicalTreatment: result.chemicalTreatment,
        preventiveMeasures: result.preventiveMeasures,
        translations: result.translations,
        dosageRecommendation: {
          acres: effectiveAcres,
          waterLiters,
          chemicalGrams
        }
      };

      await exportDiagnosticPdf(reportData, pdfLang);
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Reset Inspection
  const handleReset = () => {
    setImagePreview(null);
    setSelectedSampleId(null);
    setResult(null);
    setErrorMessage(null);
    if (typeof window !== "undefined") {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
      }
      sessionStorage.removeItem("krishidrishti_session");
      window.history.pushState({ view: "scan" }, "", "/");
    }
  };

  // Dosage computation
  const effectiveAcres = areaUnit === "acres" ? areaInput : areaInput * 0.025;
  const calculatedWater = Math.round(effectiveAcres * 200);
  const calculatedChemical = Math.round(calculatedWater * 2.5);

  const isDark = theme === "dark";

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      isDark ? "bg-[#090d0b] text-[#f3f4f6]" : "bg-[#f8f9fa] text-[#111827]"
    }`}>
      {/* 1. Header (Linear / Vercel Modern Startup Bar) */}
      <header className={`border-b transition-colors duration-200 sticky top-0 z-40 backdrop-blur-md ${
        isDark ? "bg-[#090d0b]/90 border-[#1a231e]" : "bg-white/90 border-[#e5e7eb]"
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-emerald-500">
                KrishiDrishti
              </span>
              <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded border ${
                isDark ? "bg-[#121915] text-[#9ca3af] border-[#202c24]" : "bg-[#f3f4f6] text-[#4b5563] border-[#e5e7eb]"
              }`}>
                SIH26131
              </span>
            </div>
            <div className={`hidden sm:flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-full border ${
              isDark ? "bg-[#0e1612] text-[#10b981] border-[#183324]" : "bg-emerald-50 text-emerald-800 border-emerald-200"
            }`}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Gemini 3.5 Flash-Lite</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {isOffline && (
              <span className="inline-flex items-center gap-1 text-xs text-amber-500 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                <WifiOff className="w-3 h-3" /> Offline
              </span>
            )}

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className={`p-1.5 rounded-md border transition-colors ${
                isDark
                  ? "border-[#202c24] text-[#9ca3af] hover:text-white bg-[#121915]"
                  : "border-[#e5e7eb] text-[#4b5563] hover:text-black bg-white"
              }`}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {/* Language Switcher with Subtle Active Indicator */}
            <nav className={`flex items-center text-xs font-medium rounded-md border overflow-hidden relative ${
              isDark ? "border-[#202c24] bg-[#0e1411]" : "border-[#e5e7eb] bg-white"
            }`}>
              {(["en", "hi", "mr"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => handleSetLang(l)}
                  disabled={isLanguageTransitioning}
                  className={`px-2.5 py-1 transition-all ${
                    lang === l
                      ? isDark
                        ? "bg-[#18261e] text-emerald-400 font-semibold"
                        : "bg-[#f3f4f6] text-[#111827] font-semibold"
                      : isDark
                      ? "text-[#6b7280] hover:text-[#d1d5db]"
                      : "text-[#6b7280] hover:text-[#111827]"
                  } ${isLanguageTransitioning ? "opacity-60 cursor-wait" : ""}`}
                >
                  {l === "en" ? "EN" : l === "hi" ? "हिंदी" : "मराठी"}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* 2. Main Content Area */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        {/* Real Field Samples Bar (PlantVillage Dataset) */}
        <section className="mb-7">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className={`text-xs font-semibold uppercase tracking-wider ${
              isDark ? "text-[#9ca3af]" : "text-[#4b5563]"
            }`}>
              {lang === "hi"
                ? "वास्तविक फील्ड पत्ती नमूने (जांच हेतु क्लिक करें)"
                : lang === "mr"
                ? "प्रत्यक्ष शेतातील पानांचे नमुने (चाचणीसाठी निवडा)"
                : "Field Leaf Samples (Click to test)"}
            </h2>
            <span className={`text-[11px] font-mono ${isDark ? "text-[#6b7280]" : "text-[#9ca3af]"}`}>
              PlantVillage Ground Truth
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {sampleCrops.map((sample) => {
              const isSelected = selectedSampleId === sample.id;
              const sampleName = sample.translations?.[lang]?.diseaseName || sample.diseaseName;
              return (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className={`group text-left border rounded-lg p-2 transition-all ${
                    isSelected
                      ? "border-emerald-500 ring-1 ring-emerald-500 bg-emerald-500/10"
                      : isDark
                      ? "border-[#1c2620] bg-[#0d1410] hover:border-[#2e4034]"
                      : "border-[#e5e7eb] bg-white hover:border-[#cbd5e1]"
                  }`}
                >
                  <div className={`aspect-square w-full rounded overflow-hidden mb-1.5 relative ${
                    isDark ? "bg-[#090d0b]" : "bg-[#f3f4f6]"
                  }`}>
                    <img
                      src={sample.imageUrl || sample.imageData}
                      alt={sample.cropDisplayName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <span className={`absolute bottom-1 right-1 text-[9px] font-bold px-1 rounded ${
                      sample.severity === "healthy"
                        ? "bg-emerald-600 text-white"
                        : "bg-black/70 text-white backdrop-blur-xs"
                    }`}>
                      {sample.severity === "healthy" ? "HEALTHY" : sample.severity.toUpperCase()}
                    </span>
                  </div>
                  <div className={`text-xs font-semibold truncate ${
                    isDark ? "text-[#f3f4f6]" : "text-[#111827]"
                  }`}>
                    {sample.cropDisplayName.split(" ")[0]}
                  </div>
                  <div className={`text-[11px] truncate ${
                    isDark ? "text-[#9ca3af]" : "text-[#6b7280]"
                  }`}>
                    {sampleName.split("(")[0]}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Workspace: 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Input Panel (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Target Crop Selector */}
            <div className={`border rounded-lg p-4 transition-colors ${
              isDark ? "bg-[#0d1410] border-[#1c2620]" : "bg-white border-[#e5e7eb]"
            }`}>
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                isDark ? "text-[#9ca3af]" : "text-[#4b5563]"
              }`}>
                {t.selectCrop}
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className={`w-full px-3 py-2 text-sm rounded-md border outline-none transition ${
                  isDark
                    ? "bg-[#121a15] border-[#223128] text-white focus:border-emerald-500"
                    : "bg-white border-[#d1d5db] text-[#111827] focus:border-emerald-600"
                }`}
              >
                {Object.entries(t.allCrops).map(([key, name]) => (
                  <option key={key} value={key}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            {/* Leaf Image Input / Dropzone */}
            <div className={`border rounded-lg p-4 transition-colors ${
              isDark ? "bg-[#0d1410] border-[#1c2620]" : "bg-white border-[#e5e7eb]"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <label className={`block text-xs font-semibold uppercase tracking-wider ${
                  isDark ? "text-[#9ca3af]" : "text-[#4b5563]"
                }`}>
                  {lang === "hi" ? "पत्ती की फोटो" : lang === "mr" ? "पानाचा फोटो" : "Leaf Photograph"}
                </label>
                {imagePreview && (
                  <button
                    onClick={handleReset}
                    className="text-xs text-red-500 hover:text-red-400 font-medium"
                  >
                    {t.resetButton}
                  </button>
                )}
              </div>

              {imagePreview ? (
                <div className={`relative border rounded-md overflow-hidden aspect-4/3 flex items-center justify-center ${
                  isDark ? "bg-[#080c0a] border-[#1c2620]" : "bg-slate-950 border-[#e5e7eb]"
                }`}>
                  <img
                    src={imagePreview}
                    alt="Inspected leaf"
                    className="w-full h-full object-contain"
                  />
                  {isAnalyzing && (
                    <div className="animate-scan-line" />
                  )}
                </div>
              ) : (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border border-dashed rounded-md p-7 text-center cursor-pointer transition ${
                    isDark
                      ? "border-[#223128] hover:border-emerald-500 bg-[#090d0b]"
                      : "border-[#d1d5db] hover:border-emerald-600 bg-[#fafafa]"
                  }`}
                >
                  <Upload className={`w-6 h-6 mx-auto mb-2 ${isDark ? "text-[#4b5563]" : "text-[#9ca3af]"}`} />
                  <p className={`text-sm font-medium ${isDark ? "text-[#f3f4f6]" : "text-[#111827]"}`}>
                    {t.dragDropText}
                  </p>
                  <p className={`text-xs mt-0.5 mb-3.5 ${isDark ? "text-[#6b7280]" : "text-[#6b7280]"}`}>
                    {t.uploadDesc}
                  </p>

                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        fileInputRef.current?.click();
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded border transition ${
                        isDark
                          ? "bg-[#15201a] text-white border-[#273a2e] hover:bg-[#1d2d24]"
                          : "bg-white text-[#111827] border-[#d1d5db] hover:bg-[#f3f4f6]"
                      }`}
                    >
                      {t.browseFiles}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cameraInputRef.current?.click();
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded border transition flex items-center gap-1.5 ${
                        isDark
                          ? "bg-[#15201a] text-white border-[#273a2e] hover:bg-[#1d2d24]"
                          : "bg-white text-[#111827] border-[#d1d5db] hover:bg-[#f3f4f6]"
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      {t.cameraCapture}
                    </button>
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFile(e.target.files[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFile(e.target.files[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />

              {/* Error Message */}
              {errorMessage && (
                <div className="mt-3 p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Primary Analyze Action */}
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing || !imagePreview}
                className={`mt-3.5 w-full py-2.5 px-4 text-sm font-semibold rounded transition flex items-center justify-center gap-2 ${
                  isAnalyzing || !imagePreview
                    ? isDark
                      ? "bg-[#1a231e] text-[#4b5563] cursor-not-allowed"
                      : "bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white shadow-sm"
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t.analyzingButton}
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.analyzeButton}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Diagnostic Intelligence Card (7 Cols) */}
          <div ref={resultsRef} className="lg:col-span-7 relative">
            {/* Subtle Professional Language Transition Spinner Overlay */}
            {isLanguageTransitioning && (
              <div className={`absolute inset-0 z-30 rounded-lg flex flex-col items-center justify-center backdrop-blur-xs transition-opacity duration-150 ${
                isDark ? "bg-[#090d0b]/80" : "bg-white/80"
              }`}>
                <div className={`flex items-center gap-2.5 px-4 py-2 rounded-full border shadow-sm ${
                  isDark ? "bg-[#121a15] border-[#223128] text-emerald-400" : "bg-white border-[#e5e7eb] text-emerald-700"
                }`}>
                  <span className="w-3.5 h-3.5 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                  <span className="text-xs font-mono font-medium">
                    {lang === "hi"
                      ? "हिंदी में अनुवाद किया जा रहा है..."
                      : lang === "mr"
                      ? "मराठीत भाषांतर होत आहे..."
                      : `Translating to ${transitionTargetLang}...`}
                  </span>
                </div>
              </div>
            )}

            {result ? (
              <article className={`border rounded-lg p-5 sm:p-7 transition-colors ${
                isDark ? "bg-[#0d1410] border-[#1c2620]" : "bg-white border-[#e5e7eb]"
              }`}>
                {/* Header of Report */}
                <div className={`border-b pb-5 mb-5 ${isDark ? "border-[#1c2620]" : "border-[#e5e7eb]"}`}>
                  <div className={`flex items-center justify-between text-xs font-mono mb-2 ${
                    isDark ? "text-[#9ca3af]" : "text-[#6b7280]"
                  }`}>
                    <span>
                      {lang === "hi"
                        ? "कृषि रोग निदान रिपोर्ट"
                        : lang === "mr"
                        ? "पीक रोग निदान अहवाल"
                        : "AGRONOMY DIAGNOSIS"}
                    </span>
                    <span className="text-emerald-500">
                      {resultSource.includes("3.5-flash-lite")
                        ? "Gemini 3.5 Flash-Lite"
                        : resultSource.includes("3.1-flash-lite")
                        ? "Gemini 3.1 Flash-Lite (Fallback)"
                        : "Gemini Vision"}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {result.diseaseName}
                  </h3>

                  <p className={`text-sm italic mt-1 ${isDark ? "text-[#9ca3af]" : "text-[#4b5563]"}`}>
                    Causal Pathogen: {result.scientificName}
                  </p>

                  {/* 4 Crisp Metric Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                    <div className={`p-2.5 rounded border ${
                      isDark ? "bg-[#111914] border-[#1c2820]" : "bg-[#f9fafb] border-[#e5e7eb]"
                    }`}>
                      <span className={`block text-[11px] ${isDark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>{t.confidenceScore}</span>
                      <span className="font-semibold text-sm text-emerald-500">{result.confidence}%</span>
                    </div>

                    <div className={`p-2.5 rounded border ${
                      isDark ? "bg-[#111914] border-[#1c2820]" : "bg-[#f9fafb] border-[#e5e7eb]"
                    }`}>
                      <span className={`block text-[11px] ${isDark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>{t.severityLevel}</span>
                      <span className={`font-semibold text-sm capitalize ${
                        result.severity === "healthy"
                          ? "text-emerald-500"
                          : result.severity === "severe" || result.severity === "critical"
                          ? "text-red-400"
                          : "text-amber-400"
                      }`}>
                        {result.severity}
                      </span>
                    </div>

                    <div className={`p-2.5 rounded border ${
                      isDark ? "bg-[#111914] border-[#1c2820]" : "bg-[#f9fafb] border-[#e5e7eb]"
                    }`}>
                      <span className={`block text-[11px] ${isDark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>
                        {lang === "hi" ? "प्रकार" : lang === "mr" ? "रोग प्रकार" : "Pathology"}
                      </span>
                      <span className="font-semibold text-sm">{result.pathogenType}</span>
                    </div>

                    <div className={`p-2.5 rounded border ${
                      isDark ? "bg-[#111914] border-[#1c2820]" : "bg-[#f9fafb] border-[#e5e7eb]"
                    }`}>
                      <span className={`block text-[11px] ${isDark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>
                        {lang === "hi" ? "फसल" : lang === "mr" ? "पीक" : "Crop"}
                      </span>
                      <span className="font-semibold text-sm truncate block">{result.cropIdentified?.split(" ")[0] || selectedCrop}</span>
                    </div>
                  </div>
                </div>

                {/* Diagnostic Symptoms */}
                <div className="mb-5">
                  <h4 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                    isDark ? "text-[#9ca3af]" : "text-[#6b7280]"
                  }`}>
                    {t.symptomsObserved}
                  </h4>
                  <ul className="space-y-1.5 text-xs">
                    {result.symptoms?.map((sym, i) => (
                      <li key={i} className={`flex items-start gap-2 ${
                        isDark ? "text-[#d1d5db]" : "text-[#374151]"
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 4 Treatment Tabs */}
                <div className="mb-5">
                  <div className={`flex border-b text-xs font-medium mb-3 ${
                    isDark ? "border-[#1c2620]" : "border-[#e5e7eb]"
                  }`}>
                    <button
                      onClick={() => setActiveTab("immediate")}
                      className={`pb-2 px-3 transition border-b-2 -mb-px ${
                        activeTab === "immediate"
                          ? "border-emerald-500 text-emerald-400 font-bold"
                          : isDark
                          ? "border-transparent text-[#6b7280] hover:text-[#d1d5db]"
                          : "border-transparent text-[#6b7280] hover:text-[#111827]"
                      }`}
                    >
                      {t.tabImmediate}
                    </button>
                    <button
                      onClick={() => setActiveTab("organic")}
                      className={`pb-2 px-3 transition border-b-2 -mb-px ${
                        activeTab === "organic"
                          ? "border-emerald-500 text-emerald-400 font-bold"
                          : isDark
                          ? "border-transparent text-[#6b7280] hover:text-[#d1d5db]"
                          : "border-transparent text-[#6b7280] hover:text-[#111827]"
                      }`}
                    >
                      {t.tabOrganic}
                    </button>
                    <button
                      onClick={() => setActiveTab("chemical")}
                      className={`pb-2 px-3 transition border-b-2 -mb-px ${
                        activeTab === "chemical"
                          ? "border-emerald-500 text-emerald-400 font-bold"
                          : isDark
                          ? "border-transparent text-[#6b7280] hover:text-[#d1d5db]"
                          : "border-transparent text-[#6b7280] hover:text-[#111827]"
                      }`}
                    >
                      {t.tabChemical}
                    </button>
                    <button
                      onClick={() => setActiveTab("prevention")}
                      className={`pb-2 px-3 transition border-b-2 -mb-px ${
                        activeTab === "prevention"
                          ? "border-emerald-500 text-emerald-400 font-bold"
                          : isDark
                          ? "border-transparent text-[#6b7280] hover:text-[#d1d5db]"
                          : "border-transparent text-[#6b7280] hover:text-[#111827]"
                      }`}
                    >
                      {t.tabPrevention}
                    </button>
                  </div>

                  <div className={`text-xs leading-relaxed p-3.5 rounded border ${
                    isDark ? "bg-[#111914] border-[#1c2820] text-[#d1d5db]" : "bg-[#f9fafb] border-[#e5e7eb] text-[#374151]"
                  }`}>
                    {activeTab === "immediate" && result.immediateAction}
                    {activeTab === "organic" && result.organicTreatment}
                    {activeTab === "chemical" && result.chemicalTreatment}
                    {activeTab === "prevention" && result.preventiveMeasures}
                  </div>
                </div>

                {/* Utility Buttons: Audio, Multilingual PDF Dropdown, Calc, Reset */}
                <div className={`border-t pt-4 flex flex-wrap items-center justify-between gap-2.5 text-xs ${
                  isDark ? "border-[#1c2620]" : "border-[#e5e7eb]"
                }`}>
                  <div className="flex items-center gap-2 relative">
                    <button
                      onClick={handleToggleSpeech}
                      className={`px-3 py-1.5 border rounded font-medium flex items-center gap-1.5 transition ${
                        isPlayingAudio
                          ? "bg-red-500/10 text-red-400 border-red-500/30"
                          : isDark
                          ? "bg-[#121915] text-[#f3f4f6] border-[#223128] hover:bg-[#18231d]"
                          : "bg-white text-[#111827] border-[#d1d5db] hover:bg-[#f3f4f6]"
                      }`}
                    >
                      {isPlayingAudio ? (
                        <>
                          <div className="flex items-end gap-0.5 h-3">
                            <span className="w-1 bg-red-400 wave-bar-1" />
                            <span className="w-1 bg-red-400 wave-bar-2" />
                            <span className="w-1 bg-red-400 wave-bar-3" />
                          </div>
                          {t.stopAudio}
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-emerald-500" /> {t.listenAudio} ({lang.toUpperCase()})
                        </>
                      )}
                    </button>

                    {/* PDF Export with Multi-Language Dropdown */}
                    <div className="relative" ref={pdfMenuRef}>
                      <button
                        onClick={() => setShowPdfMenu(!showPdfMenu)}
                        disabled={isExportingPdf}
                        className={`px-3 py-1.5 border rounded font-medium flex items-center gap-1.5 transition ${
                          isDark
                            ? "bg-[#121915] text-[#f3f4f6] border-[#223128] hover:bg-[#18231d]"
                            : "bg-white text-[#111827] border-[#d1d5db] hover:bg-[#f3f4f6]"
                        }`}
                      >
                        <FileDown className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{isExportingPdf ? "Generating..." : t.exportPdf}</span>
                        <ChevronDown className="w-3 h-3 text-neutral-400" />
                      </button>

                      {showPdfMenu && (
                        <div className={`absolute left-0 mt-1.5 w-52 rounded-md shadow-lg border z-50 py-1 text-xs ${
                          isDark ? "bg-[#121915] border-[#223128] text-neutral-200" : "bg-white border-[#e5e7eb] text-neutral-800"
                        }`}>
                          <div className="px-3 py-1 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                            Choose PDF Language:
                          </div>
                          <button
                            onClick={() => handleExportPdf("en")}
                            className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-emerald-500/10 hover:text-emerald-400 transition ${
                              lang === "en" ? "font-bold text-emerald-500" : ""
                            }`}
                          >
                            <span>English Report</span>
                            <span className="text-[10px] text-neutral-400 font-mono">EN</span>
                          </button>
                          <button
                            onClick={() => handleExportPdf("hi")}
                            className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-emerald-500/10 hover:text-emerald-400 transition ${
                              lang === "hi" ? "font-bold text-emerald-500" : ""
                            }`}
                          >
                            <span>हिंदी रिपोर्ट (Hindi)</span>
                            <span className="text-[10px] text-neutral-400 font-mono">HI</span>
                          </button>
                          <button
                            onClick={() => handleExportPdf("mr")}
                            className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-emerald-500/10 hover:text-emerald-400 transition ${
                              lang === "mr" ? "font-bold text-emerald-500" : ""
                            }`}
                          >
                            <span>मराठी अहवाल (Marathi)</span>
                            <span className="text-[10px] text-neutral-400 font-mono">MR</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setShowCalculator(!showCalculator)}
                      className={`px-3 py-1.5 border rounded font-medium flex items-center gap-1.5 transition ${
                        isDark
                          ? "bg-[#121915] text-[#f3f4f6] border-[#223128] hover:bg-[#18231d]"
                          : "bg-white text-[#111827] border-[#d1d5db] hover:bg-[#f3f4f6]"
                      }`}
                    >
                      <Calculator className="w-3.5 h-3.5 text-emerald-500" /> {t.dosageCalculator}
                    </button>
                  </div>

                  <button
                    onClick={handleReset}
                    className={`text-xs hover:text-white flex items-center gap-1 font-medium ${
                      isDark ? "text-[#6b7280]" : "text-[#6b7280]"
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" /> {t.resetButton}
                  </button>
                </div>

                {/* Collapsible Dosage Calculator */}
                {showCalculator && (
                  <div className={`mt-3.5 pt-3.5 border-t text-xs ${
                    isDark ? "border-[#1c2620]" : "border-[#e5e7eb]"
                  }`}>
                    <div className="flex items-center gap-2.5 mb-2">
                      <label className={isDark ? "text-[#9ca3af]" : "text-[#4b5563]"}>
                        {lang === "hi" ? "खेत का आकार:" : lang === "mr" ? "शेताचे क्षेत्रफळ:" : "Field Size:"}
                      </label>
                      <input
                        type="number"
                        min="0.25"
                        step="0.25"
                        value={areaInput}
                        onChange={(e) => setAreaInput(Math.max(0.1, parseFloat(e.target.value) || 1))}
                        className={`w-20 px-2 py-1 border rounded text-xs font-semibold ${
                          isDark ? "bg-[#121915] border-[#223128] text-white" : "bg-white border-[#d1d5db] text-[#111827]"
                        }`}
                      />
                      <select
                        value={areaUnit}
                        onChange={(e) => setAreaUnit(e.target.value as "acres" | "gunthas")}
                        className={`px-2 py-1 border rounded text-xs font-semibold ${
                          isDark ? "bg-[#121915] border-[#223128] text-white" : "bg-white border-[#d1d5db] text-[#111827]"
                        }`}
                      >
                        <option value="acres">{t.acres}</option>
                        <option value="gunthas">{t.gunthas}</option>
                      </select>
                    </div>

                    <div className={`p-2.5 rounded border text-xs flex justify-between ${
                      isDark ? "bg-[#111914] border-[#1c2820]" : "bg-[#f9fafb] border-[#e5e7eb]"
                    }`}>
                      <span>{t.waterRequired}: <strong className="text-emerald-500">{calculatedWater} L</strong></span>
                      <span>{t.sprayVolume}: <strong className="text-emerald-500">{calculatedChemical} g/ml</strong></span>
                    </div>
                  </div>
                )}
              </article>
            ) : (
              /* Awaiting Inspection Empty State */
              <div className={`border rounded-lg p-10 text-center flex flex-col items-center justify-center min-h-[380px] transition-colors ${
                isDark ? "bg-[#0d1410] border-[#1c2620]" : "bg-white border-[#e5e7eb]"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                  isDark ? "bg-[#141e17] text-emerald-500" : "bg-emerald-50 text-emerald-600"
                }`}>
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold">
                  {lang === "hi" ? "पत्ती के नमूने की प्रतीक्षा है" : lang === "mr" ? "पानाच्या नमुन्याची प्रतीक्षा आहे" : "Awaiting Leaf Sample"}
                </h3>
                <p className={`text-xs max-w-sm mt-1 mb-4 ${isDark ? "text-[#9ca3af]" : "text-[#6b7280]"}`}>
                  {lang === "hi"
                    ? "फसल चुनें, प्रभावित पत्ती की फोटो खींचें/अपलोड करें, या ऊपर दिए गए किसी भी वास्तविक नमूने पर क्लिक करके तुरंत एआई जांच शुरू करें।"
                    : lang === "mr"
                    ? "पीक निवडा, रोगट पानाचा फोटो काढा किंवा अपलोड करा, अथवा वरील कोणत्याही प्रत्यक्ष नमुन्यावर क्लिक करून त्वरित तपासणी सुरू करा."
                    : "Select a crop, snap or upload an affected leaf image, or click any sample photograph above to initiate AI pathology detection."}
                </p>
                <div className={`text-[11px] font-mono px-3 py-1 rounded border ${
                  isDark ? "bg-[#101712] border-[#1a251e] text-[#6b7280]" : "bg-[#f9fafb] border-[#e5e7eb] text-[#6b7280]"
                }`}>
                  Engine: Gemini 3.5 Flash-Lite (Vision)
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 3. Footer (Restrained) */}
      <footer className={`border-t py-4 text-xs transition-colors mt-auto ${
        isDark ? "bg-[#070a08] border-[#161e19] text-[#6b7280]" : "bg-white border-[#e5e7eb] text-[#6b7280]"
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <span>KrishiDrishti AI</span> · <span>Smart India Hackathon (SIH26131)</span> · <span>Team AI Avengers</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-emerald-500" />
            <span>Kisan Call Center: <strong>1800-180-1551</strong></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
