import sourceBank from "./quiz-source-data.json";
import type { LearningMaterial } from "./materials-data";

export type QuizCategory = "muqodimah" | "text" | "vocabulary" | "syarah" | "balaghah";

interface SourceQuestion {
  id: string;
  materialId: string;
  category: QuizCategory;
  subtopic: string;
  sourceSection: string;
  partKey: string;
  sourceNumber: string;
  sourceLabel: string;
  questionArabic: string;
  questionIndonesian: string;
  contextArabic: string;
  answerArabic: string;
  answerIndonesian: string;
  sourceFile: string;
}

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  categoryTitle: string;
  categoryArabic: string;
  subtopic: string;
  subtopicArabic: string;
  sourceSection: string;
  partKey: string;
  sourceNumber: string;
  sourceLabel: string;
  questionArabic: string;
  questionIndonesian: string;
  contextArabic?: string;
  choices: QuizChoice[];
  answerIndex: number;
  explanationArabic?: string;
  explanationIndonesian: string;
  sourceFile: string;
}

export interface QuizChoice {
  arabic: string;
  indonesian: string;
}

export const quizCategories: {
  id: QuizCategory;
  title: string;
  arabic: string;
}[] = [
  { id: "muqodimah", title: "Muqodimah", arabic: "المقدمة" },
  { id: "text", title: "Teks Bait", arabic: "نص الأبيات" },
  { id: "vocabulary", title: "Ma'ani Al-Mufradat", arabic: "معاني المفردات" },
  { id: "syarah", title: "Syarah Ijmali Bait", arabic: "الشرح الإجمالي للأبيات" },
  { id: "balaghah", title: "Balaghah", arabic: "البلاغة" },
];

function isQuizCategory(value: string): value is QuizCategory {
  return quizCategories.some((category) => category.id === value);
}

const sourceQuestions: SourceQuestion[] = sourceBank.map((question) => {
  if (!isQuizCategory(question.category)) {
    throw new Error(`Unknown quiz category "${question.category}" in ${question.sourceFile}.`);
  }
  return { ...question, category: question.category };
});

function hash(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function normalizeAnswer(value: string) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function createChoices(question: SourceQuestion, materialQuestions: SourceQuestion[]) {
  const correctAnswer: QuizChoice = {
    arabic: question.answerArabic,
    indonesian: question.answerIndonesian,
  };
  const correctKey = normalizeAnswer(correctAnswer.indonesian || correctAnswer.arabic);
  const answerPool = [
    ...materialQuestions
      .filter((candidate) => candidate.category === question.category && candidate.partKey === question.partKey),
    ...materialQuestions
      .filter((candidate) => candidate.category === question.category),
    ...materialQuestions,
    ...sourceQuestions
      .filter((candidate) => candidate.category === question.category),
    ...sourceQuestions,
  ];
  const distractors = new Map<string, QuizChoice>();

  for (const candidate of answerPool) {
    const choice = {
      arabic: candidate.answerArabic,
      indonesian: candidate.answerIndonesian,
    };
    const key = normalizeAnswer(choice.indonesian || choice.arabic);
    if (key && key !== correctKey && !distractors.has(key)) {
      distractors.set(key, choice);
    }
    if (distractors.size === 3) break;
  }

  if (distractors.size !== 3) {
    throw new Error(`Not enough distinct source answers to build choices for ${question.id}.`);
  }

  const choices = [correctAnswer, ...distractors.values()]
    .sort(
      (left, right) =>
        hash(`${question.id}:${left.indonesian || left.arabic}`)
        - hash(`${question.id}:${right.indonesian || right.arabic}`),
    );

  return {
    choices,
    answerIndex: choices.findIndex(
      (choice) => normalizeAnswer(choice.indonesian || choice.arabic) === correctKey,
    ),
  };
}

export function createQuizQuestions(material: LearningMaterial): QuizQuestion[] {
  const materialQuestions = sourceQuestions.filter((question) => question.materialId === material.id);

  return materialQuestions.map((question) => {
    const category = quizCategories.find((item) => item.id === question.category);
    if (!category) {
      throw new Error(`Quiz category "${question.category}" is not configured.`);
    }

    return {
      id: question.id,
      category: question.category,
      categoryTitle: category.title,
      categoryArabic: category.arabic,
      subtopic: question.subtopic,
      subtopicArabic: category.arabic,
      sourceSection: question.sourceSection,
      partKey: question.partKey,
      sourceNumber: question.sourceNumber,
      sourceLabel: question.sourceLabel,
      questionArabic: question.questionArabic,
      questionIndonesian: question.questionIndonesian,
      contextArabic: question.contextArabic || undefined,
      ...createChoices(question, materialQuestions),
      explanationArabic: question.answerArabic || undefined,
      explanationIndonesian: question.answerIndonesian,
      sourceFile: question.sourceFile,
    };
  });
}
