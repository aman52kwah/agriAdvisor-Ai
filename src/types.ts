export type Language = 'en' | 'fr' | 'ak' | 'yo' | 'ha';

export interface Translation {
  title: string;
  subtitle: string;
  diagnosis: string;
  planting: string;
  advisory: string;
  uploadPrompt: string;
  analyzing: string;
  diagnosisResult: string;
  weatherAdvice: string;
  selectLanguage: string;
  cameraAccess: string;
  offlineMode: string;
  actionableAdvice: string;
  pests: string;
  diseases: string;
  nutrients: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    title: "AgriAdvisor AI",
    subtitle: "Closing the Extension Gap",
    diagnosis: "Crop Diagnosis",
    planting: "Planting Guide",
    advisory: "Expert Advice",
    uploadPrompt: "Tap to take a photo or upload crop image",
    analyzing: "Analyzing crop health...",
    diagnosisResult: "Diagnosis Result",
    weatherAdvice: "Climate-Smart Advice",
    selectLanguage: "Select Language",
    cameraAccess: "Camera Access Required",
    offlineMode: "Offline Mode Active",
    actionableAdvice: "Actionable Advice",
    pests: "Pests",
    diseases: "Diseases",
    nutrients: "Nutrient Deficiency"
  },
  fr: {
    title: "AgriAdvisor AI",
    subtitle: "Combler le fossé de vulgarisation",
    diagnosis: "Diagnostic des cultures",
    planting: "Guide de plantation",
    advisory: "Conseils d'experts",
    uploadPrompt: "Appuyez pour prendre une photo ou télécharger une image",
    analyzing: "Analyse de la santé des cultures...",
    diagnosisResult: "Résultat du diagnostic",
    weatherAdvice: "Conseils climato-intelligents",
    selectLanguage: "Choisir la langue",
    cameraAccess: "Accès à la caméra requis",
    offlineMode: "Mode hors ligne actif",
    actionableAdvice: "Conseils exploitables",
    pests: "Ravageurs",
    diseases: "Maladies",
    nutrients: "Carence en nutriments"
  },
  ak: {
    title: "AgriAdvisor AI",
    subtitle: "Mmoa ma Akuafoɔ",
    diagnosis: "Afuom mu Nhwehwɛmu",
    planting: "Dua ho Kwankyerɛ",
    advisory: "Afutuo",
    uploadPrompt: "Mia ha na yi mfoni anaa fa mfoni firi wo fon so",
    analyzing: "Yɛrehwehwɛ afuom no mu...",
    diagnosisResult: "Nhwehwɛmu no mu nsɛm",
    weatherAdvice: "Wiem nsakraeɛ ho afutuo",
    selectLanguage: "Yi wo kasa",
    cameraAccess: "Yɛhia kwan kɔ wo mfoni yi deɛ mu",
    offlineMode: "Wunni intanɛt nanso ɛyɛ adwuma",
    actionableAdvice: "Deɛ ɛsɛ sɛ woyɛ",
    pests: "Mmoawa",
    diseases: "Yareɛ",
    nutrients: "Aduane a ɛhia afuom no"
  },
  yo: {
    title: "AgriAdvisor AI",
    subtitle: "Ìrànlọ́wọ́ fún Àwọn Àgbẹ̀",
    diagnosis: "Ayẹ̀wò Ohun-ọ̀gbìn",
    planting: "Ìtọ́sọ́nà Gbígbin",
    advisory: "Ìmọ̀ràn Ògbógi",
    uploadPrompt: "Tẹ̀ ẹ́ láti ya fọ́tò tàbí gbé fọ́tò ohun-ọ̀gbìn sókè",
    analyzing: "À n yẹ ìlera ohun-ọ̀gbìn wò...",
    diagnosisResult: "Èsì Ayẹ̀wò",
    weatherAdvice: "Ìmọ̀ràn lórí Ojú-ọjọ́",
    selectLanguage: "Yan Èdè",
    cameraAccess: "A nílò àyè sí kámẹ́rà rẹ",
    offlineMode: "Ìmọ̀ràn láìsí Íńtánẹ́ẹ̀tì",
    actionableAdvice: "Ìgbésẹ̀ láti gbé",
    pests: "Kòkòrò",
    diseases: "Àìsàn",
    nutrients: "Àìtó Oúnjẹ Ohun-ọ̀gbìn"
  },
  ha: {
    title: "AgriAdvisor AI",
    subtitle: "Tallafin Manoma",
    diagnosis: "Binciken Shuka",
    planting: "Jagorar Shuka",
    advisory: "Shawarar Kwararru",
    uploadPrompt: "Danna don daukar hoto ko sanya hoton shuka",
    analyzing: "Ana binciken lafiyar shuka...",
    diagnosisResult: "Sakamakon Bincike",
    weatherAdvice: "Shawarar Yanayi",
    selectLanguage: "Zabi Harshe",
    cameraAccess: "Ana bukatar izinin kyamara",
    offlineMode: "Yanayin ba tare da intanet ba",
    actionableAdvice: "Abin da za a yi",
    pests: "Kwari",
    diseases: "Cututtuka",
    nutrients: "Rashin sinadaran kasa"
  }
};
