import sourceMaterials from "./source-materials.json";
import { risalahSections } from "./risalah-data";

export type LevelId = "mustawa4" | "mustawa5" | "tadribat";
export type BranchId = "bayan" | "maani" | "badi";

export interface VocabularyItem {
  word: string;
  arabicMeaning?: string;
  indonesian?: string;
}

export interface BalaghahItem {
  title?: string;
  example?: string;
  location?: string;
  arabic?: string;
  indonesian?: string;
  raw?: string;
}

export interface LessonEntry {
  number: number;
  heading: string;
  arabicText?: string;
  translation?: string;
  vocabulary: VocabularyItem[];
  vocabularyText?: string;
  syarahArabic?: string;
  syarahIndonesian?: string;
  syarahText?: string;
  questionArabic?: string;
  questionIndonesian?: string;
  answerArabic?: string;
  answerIndonesian?: string;
  balaghah: Partial<Record<BranchId, BalaghahItem[]>>;
  balaghahGeneral?: { arabic?: string; indonesian?: string };
  balaghahSummary?: string[];
  sourceText?: string;
}

export interface MuqodimahItem {
  arab: string;
  indonesia: string;
  is_heading?: boolean;
}

export interface LearningMaterial {
  id: string;
  level: LevelId;
  title: string;
  arabicTitle?: string;
  author?: string;
  biography?: string[];
  muqodimah?: MuqodimahItem[];
  entries: LessonEntry[];
  prelude?: string;
  balaghahPrelude?: string;
}

type RawBranchItem = { jenis: string; arab: string; indo: string };
type RawHazliyyahAnalysis = {
  nomor: number;
  teks: string;
  maani: RawBranchItem;
  bayan: RawBranchItem[];
  badi: RawBranchItem[];
};
type RawDetailedBalaghahItem = {
  jenis: string;
  contoh: string;
  penjelasan_arab: string;
  penjelasan_indonesia: string;
};
type RawMutanabbiBranchItem = {
  jenis: string;
  lokasi: string;
  penjelasan_arab: string;
  penjelasan_indonesia: string;
};

function mapNamedBalaghah(items: RawBranchItem[]): BalaghahItem[] {
  return items.map((item) => ({
    title: item.jenis,
    arabic: item.arab,
    indonesian: item.indo,
  }));
}

function mapHazliyyahBalaghahBySection() {
  const analysisBySection = new Map<number, RawHazliyyahAnalysis>();

  for (const analysis of sourceMaterials.hazliyyah) {
    const analysisText = analysis.teks.replace(/^«|»$/g, "").trim();
    const section = risalahSections.find((item) => analysisText.includes(item.teks));

    if (!section) {
      throw new Error(`Could not match Hazliyyah Balaghah analysis ${analysis.nomor} to a lesson section.`);
    }
    if (analysisBySection.has(section.nomor)) {
      throw new Error(`Multiple Hazliyyah Balaghah analyses matched lesson section ${section.nomor}.`);
    }

    analysisBySection.set(section.nomor, analysis);
  }

  return analysisBySection;
}

function mapDetailedBalaghah(items: RawDetailedBalaghahItem[]): BalaghahItem[] {
  return items.map((item) => ({
    title: item.jenis,
    example: item.contoh,
    arabic: item.penjelasan_arab,
    indonesian: item.penjelasan_indonesia,
  }));
}

function extractRawSection(block: string, label: string, nextLabel: string) {
  const start = block.indexOf(`${label}:`);
  if (start < 0) return "";
  const contentStart = start + label.length + 1;
  const end = block.indexOf(`\n\n${nextLabel}:`, contentStart);
  return block.slice(contentStart, end < 0 ? undefined : end).trim();
}

function extractLabeledValue(text: string, label: string, nextLabel?: string) {
  const start = text.indexOf(label);
  if (start < 0) return "";
  const contentStart = start + label.length;
  const end = nextLabel ? text.indexOf(nextLabel, contentStart) : -1;
  return text.slice(contentStart, end < 0 ? undefined : end).trim();
}

function parseAlJabalVocabulary(text: string): VocabularyItem[] {
  return text.split(/\r?\n/).flatMap((line) => {
    const cleanLine = line.trim().replace(/^-+\s*/, "");
    if (!cleanLine) return [];

    const separator = cleanLine.indexOf(":");
    if (separator < 0) return [{ word: cleanLine }];

    const word = cleanLine.slice(0, separator).trim();
    const meaning = cleanLine.slice(separator + 1).trim();
    const translationStart = meaning.lastIndexOf(" (");
    const hasTranslation = translationStart >= 0 && meaning.endsWith(")");

    return [{
      word,
      arabicMeaning: hasTranslation ? meaning.slice(0, translationStart).trim() : meaning,
      ...(hasTranslation ? { indonesian: meaning.slice(translationStart + 2, -1).trim() } : {}),
    }];
  });
}

function parseAlJabal() {
  const partOne = sourceMaterials.alJabal.bagian1;
  const baitPattern = /(?=^--- Bait \d+ ---\s*$)/m;
  const firstBlocks = partOne.split(baitPattern).filter((block) => /^--- Bait \d+ ---/m.test(block));

  const entries = firstBlocks.map((block, index): LessonEntry => {
    const number = Number(block.match(/^--- Bait (\d+) ---/m)?.[1] ?? index + 1);
    const textAndTranslation = extractRawSection(block, "Teks & Terjemahan", "Mufrodat");
    const [arabicText = "", ...translationLines] = textAndTranslation.split(/\r?\n/);
    const vocabularyText = extractRawSection(block, "Mufrodat", "Syarah");
    const syarahText = extractRawSection(block, "Syarah", "Balagah");
    const balaghahSource = sourceMaterials.alJabal.balaghah_per_bait.find((item) => item.bait === number);
    if (!balaghahSource) {
      throw new Error(`Balaghah data for Al-Jabal bait ${number} is missing.`);
    }
    const balaghah: Partial<Record<BranchId, BalaghahItem[]>> = {
      maani: mapNamedBalaghah(balaghahSource.ilmu_maani),
      bayan: mapNamedBalaghah(balaghahSource.ilmu_bayan),
      badi: mapNamedBalaghah(balaghahSource.ilmu_badi),
    };

    return {
      number,
      heading: `Bait ${number}`,
      arabicText: arabicText.trim(),
      translation: translationLines.join("\n").trim(),
      vocabulary: parseAlJabalVocabulary(vocabularyText),
      syarahArabic: extractLabeledValue(syarahText, "الشرح:", "Terjemahan:"),
      syarahIndonesian: extractLabeledValue(syarahText, "Terjemahan:"),
      balaghah,
    };
  });

  return { entries };
}

const alJabal = parseAlJabal();
const hazliyyahBalaghahBySection = mapHazliyyahBalaghahBySection();

export const learningMaterials: LearningMaterial[] = [
  {
    id: "ibn-al-rumi",
    level: "mustawa4",
    title: "Analisis Balaghah Ibn Al-Rumi",
    arabicTitle: "حادث جلل لا يجدي معه بكاء",
    author: "Ibn al-Rumi (ابن الرومي)",
    muqodimah: sourceMaterials.ibnAlRumiMuqodimah,
    entries: sourceMaterials.ibnAlRumi.map((item) => ({
      number: item.bait,
      heading: `Bait ${item.bait}`,
      arabicText: item.teks_arab,
      translation: item.terjemahan,
      vocabulary: Object.entries(item.mufrodat).map(([word, arabicMeaning]) => ({
        word,
        arabicMeaning,
      })),
      syarahArabic: item.syarah.arab,
      syarahIndonesian: item.syarah.indo,
      balaghah: {
        bayan: mapNamedBalaghah(item.balagah.ilmu_bayan),
        maani: mapNamedBalaghah(item.balagah.ilmu_maani),
        badi: mapNamedBalaghah(item.balagah.ilmu_badi),
      },
    })),
  },
  {
    id: "aroka-ashiyyal-dami",
    level: "mustawa4",
    title: "Qashidah 'Aroka Ashiyyal Dam'i'",
    arabicTitle: "أراك عصي الدمع",
    author: "Abu Firas al-Hamdani",
    muqodimah: sourceMaterials.arokaMuqodimah,
    entries: sourceMaterials.aroka.map((item) => ({
      number: item.bait,
      heading: item.judul,
      arabicText: item.teks_arab,
      translation: item.terjemahan,
      vocabulary: item.mufrodat.map((word) => ({
        word: word.kata,
        arabicMeaning: word.arab,
        indonesian: word.indo,
      })),
      syarahArabic: item.syarah_arab,
      syarahIndonesian: item.syarah_indo,
      balaghah: {
        maani: mapNamedBalaghah(item.balaghah_per_bab.ilmu_maani),
        badi: mapNamedBalaghah(item.balaghah_per_bab.ilmu_badi),
        bayan: mapNamedBalaghah(item.balaghah_per_bab.ilmu_bayan),
      },
    })),
  },
  {
    id: "maqamah-madhiriyyah",
    level: "tadribat",
    title: "Soal Maqamah Madhiriyyah",
    arabicTitle: "المقامة المضيرية",
    entries: sourceMaterials.maqamah.map((item) => ({
      number: item.nomor,
      heading: `Soal ${item.nomor} · ${item.bagian}`,
      vocabulary: [],
      questionArabic: item.soal_arab,
      questionIndonesian: item.soal_indo,
      answerArabic: item.jawaban_arab,
      answerIndonesian: item.jawaban_indo,
      balaghah: {},
    })),
  },
  {
    id: "syair-al-mutanabbi",
    level: "mustawa4",
    title: "Syair Al-Mutanabbi",
    arabicTitle: "أفاضل الناس أغراض لدى الزمان",
    author: "Al-Mutanabbi (المتنبي)",
    muqodimah: sourceMaterials.mutanabbiMuqodimah,
    entries: sourceMaterials.mutanabbi.map((item) => ({
      number: item.bait,
      heading: `Bait ${item.bait}`,
      arabicText: item.teks_arab,
      translation: item.terjemahan_indonesia,
      vocabulary: Object.entries(item.maanil_mufradat).map(([word, arabicMeaning]) => ({
        word,
        arabicMeaning,
      })),
      syarahArabic: item.syarah.arab,
      syarahIndonesian: item.syarah.indonesia,
      balaghah: {
        bayan: item.balagah.ilmu_bayan.map((entry: RawMutanabbiBranchItem) => ({
          title: entry.jenis,
          location: entry.lokasi,
          arabic: entry.penjelasan_arab,
          indonesian: entry.penjelasan_indonesia,
        })),
        maani: item.balagah.ilmu_maani.map((entry: RawMutanabbiBranchItem) => ({
          title: entry.jenis,
          location: entry.lokasi,
          arabic: entry.penjelasan_arab,
          indonesian: entry.penjelasan_indonesia,
        })),
        badi: item.balagah.ilmu_badi.map((entry: RawMutanabbiBranchItem) => ({
          title: entry.jenis,
          location: entry.lokasi,
          arabic: entry.penjelasan_arab,
          indonesian: entry.penjelasan_indonesia,
        })),
      },
    })),
  },
  {
    id: "al-jabal-ibnu-khafajah",
    level: "mustawa5",
    title: "Al-Jabal – Ibnu Khafajah",
    arabicTitle: "وَأَرْعَنَ طَمَّاحِ الذُّؤَابَةِ",
    author: "Ibnu Khafajah al-Andalusi",
    muqodimah: sourceMaterials.alJabalMuqodimah,
    entries: alJabal.entries,
  },
  {
    id: "risalah-jiddiyyah",
    level: "mustawa5",
    title: "Risalah Jiddiyyah",
    arabicTitle: "الرسالة الجدية",
    author: "Ibnu Zaidun",
    muqodimah: sourceMaterials.jiddiyyahMuqodimah,
    entries: sourceMaterials.jiddiyyah.map((item) => ({
      number: item.nomor,
      heading: `Bagian ${item.nomor}`,
      arabicText: item.teks_arab,
      vocabulary: Object.entries(item.syarah_mufradat).map(([word, meaning]) => ({
        word,
        arabicMeaning: meaning.arab,
        indonesian: meaning.terjemahan,
      })),
      syarahArabic: item.syarah_ijmali_balaghah.arab,
      syarahIndonesian: item.syarah_ijmali_balaghah.terjemahan,
      balaghah: {
        maani: mapDetailedBalaghah(item.balaghah.ilmu_maani),
        bayan: mapDetailedBalaghah(item.balaghah.ilmu_bayan),
        badi: mapDetailedBalaghah(item.balaghah.ilmu_badi),
      },
    })),
  },
  {
    id: "risalah-hazliyyah",
    level: "mustawa5",
    title: "Risalah Hazliyyah",
    arabicTitle: "الرسالة الهزلية",
    author: "Ibnu Zaidun",
    muqodimah: sourceMaterials.hazliyyahMuqodimah,
    entries: risalahSections.map((item) => {
      const analysis = hazliyyahBalaghahBySection.get(item.nomor);

      return {
        number: item.nomor,
        heading: `Bagian ${item.nomor}`,
        arabicText: item.teks,
        vocabulary: item.kosakata.map(([word, arabicMeaning, indonesian]) => ({
          word,
          arabicMeaning,
          indonesian,
        })),
        syarahArabic: item.makna_arab,
        syarahIndonesian: item.makna_indo,
        balaghah: analysis
          ? {
              maani: mapNamedBalaghah([analysis.maani]),
              bayan: mapNamedBalaghah(analysis.bayan),
              badi: mapNamedBalaghah(analysis.badi),
            }
          : {},
      };
    }),
  },
];

export const learningLevels = [
  {
    id: "mustawa4",
    arabicTitle: "المستوى الرابع",
    title: "Mustawa 4",
    description: "Pembelajaran Sastra Arab Tingkat 4",
    materialIds: [
      "ibn-al-rumi",
      "aroka-ashiyyal-dami",
      "syair-al-mutanabbi",
    ],
  },
  {
    id: "mustawa5",
    arabicTitle: "المستوى الخامس",
    title: "Mustawa 5",
    description: "Pembelajaran Sastra Arab Tingkat 5",
    materialIds: [
      "al-jabal-ibnu-khafajah",
      "risalah-jiddiyyah",
      "risalah-hazliyyah",
    ],
  },
  {
    id: "tadribat",
    arabicTitle: "التدريبات",
    title: "Tadribat",
    description: "Latihan dan soal sastra Arab",
    materialIds: ["maqamah-madhiriyyah"],
  },
] as const;
