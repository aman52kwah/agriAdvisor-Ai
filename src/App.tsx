import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Camera, 
  Sprout, 
  CloudSun, 
  MessageSquare, 
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  WifiOff,
  ChevronRight,
  Info
} from "lucide-react";
import { useDropzone } from "react-dropzone";
import { Language, translations } from "./types";
import { LanguageSelector } from "./components/LanguageSelector";
import { FeedbackSection } from "./components/FeedbackSection";
import { diagnoseCrop, getPlantingAdvice, getGeneralAdvisory } from "./services/geminiService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeTab, setActiveTab] = useState("diagnosis");
  const [isOffline, setIsOffline] = useState(false);
  
  // Diagnosis State
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState<any>(null);

  // Planting State
  const [plantingAdvice, setPlantingAdvice] = useState<any>(null);
  const [isLoadingPlanting, setIsLoadingPlanting] = useState(false);

  // Advisory State
  const [query, setQuery] = useState("");
  const [advisoryResponse, setAdvisoryResponse] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);

  const t = translations[language];

  // Simulate offline check
  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
      handleDiagnosis(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, [language]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false
  } as any);

  const handleDiagnosis = async (img: string) => {
    setIsAnalyzing(true);
    setDiagnosisResult(null);
    try {
      const result = await diagnoseCrop(img, language);
      setDiagnosisResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const fetchPlantingAdvice = async () => {
    setIsLoadingPlanting(true);
    try {
      // Mock location for prototype
      const result = await getPlantingAdvice("Kumasi, Ghana", "Maize", language);
      setPlantingAdvice(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingPlanting(false);
    }
  };

  const handleAskExpert = async () => {
    if (!query.trim()) return;
    setIsAsking(true);
    try {
      const result = await getGeneralAdvisory(query, language);
      setAdvisoryResponse(result || null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-md bg-white border-b border-stone-200 px-4 py-4 sticky top-0 z-50 flex justify-between items-center shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-emerald-800 tracking-tight">{t.title}</h1>
          <p className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold">{t.subtitle}</p>
        </div>
        <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md p-4 pb-24">
        {isOffline && (
          <Alert className="mb-4 bg-amber-50 border-amber-200 text-amber-800">
            <WifiOff className="h-4 w-4" />
            <AlertTitle className="text-xs font-bold uppercase tracking-wider">{t.offlineMode}</AlertTitle>
            <AlertDescription className="text-xs">
              Advice is cached. Diagnosis requires connection.
            </AlertDescription>
          </Alert>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-6 bg-stone-100 p-1 rounded-xl">
            <TabsTrigger value="diagnosis" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm text-xs font-medium">
              <Camera className="w-4 h-4 mr-1.5" />
              {t.diagnosis.split(' ')[0]}
            </TabsTrigger>
            <TabsTrigger value="planting" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm text-xs font-medium">
              <Sprout className="w-4 h-4 mr-1.5" />
              {t.planting.split(' ')[0]}
            </TabsTrigger>
            <TabsTrigger value="advisory" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm text-xs font-medium">
              <MessageSquare className="w-4 h-4 mr-1.5" />
              {t.advisory.split(' ')[0]}
            </TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <TabsContent value="diagnosis" key="diagnosis">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <Card className="border-dashed border-2 border-emerald-200 bg-emerald-50/30 overflow-hidden">
                  <div {...getRootProps()} className="p-8 text-center cursor-pointer hover:bg-emerald-50 transition-colors">
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        <Camera className="w-8 h-8" />
                      </div>
                      <p className="text-sm font-medium text-emerald-800">{t.uploadPrompt}</p>
                    </div>
                  </div>
                  {image && (
                    <div className="px-4 pb-4">
                      <img src={image} alt="Crop" className="w-full h-48 object-cover rounded-lg border border-emerald-100" />
                    </div>
                  )}
                </Card>

                {isAnalyzing && (
                  <div className="flex items-center justify-center p-8 gap-3 text-emerald-700">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span className="text-sm font-medium">{t.analyzing}</span>
                  </div>
                )}

                {diagnosisResult && (
                  <Card className="border-emerald-100 shadow-md overflow-hidden">
                    <CardHeader className="bg-emerald-50/50 pb-3">
                      <div className="flex justify-between items-start">
                        <Badge variant={diagnosisResult.urgency === 'High' ? 'destructive' : 'secondary'} className="mb-2">
                          {diagnosisResult.urgency} Urgency
                        </Badge>
                        <Badge variant="outline" className="bg-white">
                          {diagnosisResult.confidence} Confidence
                        </Badge>
                      </div>
                      <CardTitle className="text-lg text-emerald-900">{diagnosisResult.diagnosis}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-4">
                      <p className="text-sm text-stone-600 leading-relaxed">{diagnosisResult.description}</p>
                      
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t.actionableAdvice}
                        </h4>
                        <ul className="space-y-2">
                          {diagnosisResult.recommendations.map((rec: string, i: number) => (
                            <li key={i} className="flex gap-2 text-sm text-stone-700 bg-stone-50 p-2 rounded-md border border-stone-100">
                              <span className="font-bold text-emerald-600">{i + 1}.</span>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <FeedbackSection 
                        language={language} 
                        onFeedback={(isPositive) => console.log(`Diagnosis feedback: ${isPositive}`)} 
                      />
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </TabsContent>

            <TabsContent value="planting" key="planting">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-amber-700 mb-1">
                      <CloudSun className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-widest">Localized Forecast</span>
                    </div>
                    <CardTitle className="text-xl text-amber-900">Kumasi, Ghana</CardTitle>
                    <CardDescription className="text-amber-700/70">April 2026 • Early Rainy Season</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={fetchPlantingAdvice} 
                      disabled={isLoadingPlanting}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl h-12 shadow-lg shadow-amber-200/50"
                    >
                      {isLoadingPlanting ? <Loader2 className="animate-spin mr-2" /> : <Sprout className="mr-2" />}
                      {t.weatherAdvice}
                    </Button>
                  </CardContent>
                </Card>

                {plantingAdvice && (
                  <Card className="border-amber-100 shadow-md">
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-stone-500 uppercase">Best Time to Plant</p>
                          <p className="text-lg font-bold text-amber-900">{plantingAdvice.bestTime}</p>
                        </div>
                        <Badge variant={plantingAdvice.riskLevel === 'Low' ? 'default' : 'outline'} className={plantingAdvice.riskLevel === 'Low' ? 'bg-emerald-500' : ''}>
                          {plantingAdvice.riskLevel} Risk
                        </Badge>
                      </div>
                      
                      <div className="h-px w-full bg-amber-100" />
                      
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-stone-500 uppercase">Weather Outlook</p>
                        <p className="text-sm text-stone-700 leading-relaxed">{plantingAdvice.weatherOutlook}</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-bold text-stone-500 uppercase">Climate-Smart Tips</p>
                        <div className="grid gap-2">
                          {plantingAdvice.tips.map((tip: string, i: number) => (
                            <div key={i} className="flex items-start gap-2 bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
                              <Info className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                              <p className="text-sm text-stone-700">{tip}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <FeedbackSection 
                        language={language} 
                        onFeedback={(isPositive) => console.log(`Planting feedback: ${isPositive}`)} 
                      />
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </TabsContent>

            <TabsContent value="advisory" key="advisory">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="relative">
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask anything about your farm..."
                    className="w-full h-32 p-4 rounded-2xl border-2 border-stone-200 focus:border-emerald-500 focus:ring-0 transition-all resize-none text-sm"
                  />
                  <Button 
                    onClick={handleAskExpert}
                    disabled={isAsking || !query.trim()}
                    className="absolute bottom-3 right-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-4 py-2 h-auto"
                  >
                    {isAsking ? <Loader2 className="animate-spin" /> : <ChevronRight />}
                  </Button>
                </div>

                {advisoryResponse && (
                  <Card className="border-emerald-100 shadow-md">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-emerald-800 flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Expert Response
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[300px] pr-4">
                        <div className="text-sm text-stone-700 leading-relaxed whitespace-pre-wrap">
                          {advisoryResponse}
                        </div>
                      </ScrollArea>
                      <FeedbackSection 
                        language={language} 
                        onFeedback={(isPositive) => console.log(`Advisory feedback: ${isPositive}`)} 
                      />
                    </CardContent>
                  </Card>
                )}

                <div className="grid grid-cols-2 gap-3">
                  {['Maize Pests', 'Soil Health', 'Irrigation', 'Market Prices'].map((topic) => (
                    <button
                      key={topic}
                      onClick={() => setQuery(`Tell me about ${topic}`)}
                      className="p-3 text-left text-xs font-medium bg-white border border-stone-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 transition-all text-stone-600"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </main>

      {/* Bottom Nav Simulation for Mobile */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-stone-200 px-6 py-3 flex justify-around items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button onClick={() => setActiveTab('diagnosis')} className={`flex flex-col items-center gap-1 ${activeTab === 'diagnosis' ? 'text-emerald-600' : 'text-stone-400'}`}>
          <Camera className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Diagnosis</span>
        </button>
        <button onClick={() => setActiveTab('planting')} className={`flex flex-col items-center gap-1 ${activeTab === 'planting' ? 'text-emerald-600' : 'text-stone-400'}`}>
          <Sprout className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Planting</span>
        </button>
        <button onClick={() => setActiveTab('advisory')} className={`flex flex-col items-center gap-1 ${activeTab === 'advisory' ? 'text-emerald-600' : 'text-stone-400'}`}>
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Advisory</span>
        </button>
      </nav>
    </div>
  );
}
