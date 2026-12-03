"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  CircleX,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import type { LearningMaterial } from "./materials-data";
import {
  createQuizQuestions,
  quizCategories,
  type QuizCategory,
} from "./quiz-data";

type Props = {
  material: LearningMaterial;
  onBack: () => void;
};

type CategoryFilter = QuizCategory | "all";
type SavedAnswers = Record<string, number>;

const optionLetters = ["أ", "ب", "ج", "د"];

function readSavedAnswers(value: string, questionBank: ReturnType<typeof createQuizQuestions>): SavedAnswers {
  const parsed: unknown = JSON.parse(value);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Saved quiz progress must be an object.");
  }

  const saved = parsed as Record<string, unknown>;
  const questions = new Map(questionBank.map((question) => [question.id, question]));
  const answers: SavedAnswers = {};

  for (const [questionId, answer] of Object.entries(saved)) {
    const question = questions.get(questionId);
    if (
      question
      && typeof answer === "number"
      && Number.isInteger(answer)
      && answer >= 0
      && answer < question.choices.length
    ) {
      answers[questionId] = answer;
    }
  }

  return answers;
}

export default function QuizPanel({ material, onBack }: Props) {
  const storageKey = `rihlah-adabiyyah-quiz-${material.id}-v2`;
  const questionBank = useMemo(() => createQuizQuestions(material), [material]);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [partFilter, setPartFilter] = useState("all");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<SavedAnswers>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? readSavedAnswers(saved, questionBank) : {};
    } catch (error) {
      console.error("Could not load saved quiz progress.", error);
      return {};
    }
  });
  const [showResults, setShowResults] = useState(false);
  const categoryQuestions = useMemo(
    () => categoryFilter === "all"
      ? questionBank
      : questionBank.filter((question) => question.category === categoryFilter),
    [categoryFilter, questionBank],
  );
  const partOptions = useMemo(() => {
    const parts = new Map<string, string>();
    for (const question of categoryQuestions) {
      if (!parts.has(question.partKey)) parts.set(question.partKey, question.sourceLabel);
    }
    return [...parts.entries()].map(([key, label]) => ({ key, label }));
  }, [categoryQuestions]);
  const questions = useMemo(
    () => partFilter === "all"
      ? categoryQuestions
      : categoryQuestions.filter((question) => question.partKey === partFilter),
    [categoryQuestions, partFilter],
  );

  const persistAnswers = (nextAnswers: SavedAnswers) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextAnswers));
    } catch (error) {
      console.error("Could not save quiz progress.", error);
    }
  };

  const currentQuestion = questions[questionIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const scopedAnswers = questions.flatMap((question) => {
    const answer = answers[question.id];
    return answer === undefined ? [] : [{ question, answer }];
  });
  const answeredCount = scopedAnswers.length;
  const correctCount = scopedAnswers.filter(({ question, answer }) => answer === question.answerIndex).length;
  const wrongCount = answeredCount - correctCount;
  const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
  const score = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
  const progress = questions.length ? (answeredCount / questions.length) * 100 : 0;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;
  const isComplete = showResults && allAnswered;
  const starsEarned = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : accuracy >= 40 ? 1 : 0;

  const categoryResults = quizCategories
    .map((category) => {
      const categoryScope = questions.filter((question) => question.category === category.id);
      const categoryAnswered = categoryScope.filter((question) => answers[question.id] !== undefined);
      const categoryCorrect = categoryAnswered.filter(
        (question) => answers[question.id] === question.answerIndex,
      ).length;
      return {
        ...category,
        total: categoryScope.length,
        answered: categoryAnswered.length,
        correct: categoryCorrect,
        accuracy: categoryAnswered.length
          ? Math.round((categoryCorrect / categoryAnswered.length) * 100)
          : 0,
      };
    })
    .filter((category) => category.total > 0);

  const resetScope = () => {
    const nextAnswers = { ...answers };
    for (const question of questions) delete nextAnswers[question.id];
    setAnswers(nextAnswers);
    persistAnswers(nextAnswers);
    setQuestionIndex(0);
    setShowResults(false);
  };

  const changeCategory = (category: CategoryFilter) => {
    setCategoryFilter(category);
    setPartFilter("all");
    setQuestionIndex(0);
    setShowResults(false);
  };

  const changePart = (part: string) => {
    setPartFilter(part);
    setQuestionIndex(0);
    setShowResults(false);
  };

  const chooseAnswer = (optionIndex: number) => {
    if (!currentQuestion || currentAnswer !== undefined) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: optionIndex };
    setAnswers(nextAnswers);
    persistAnswers(nextAnswers);
  };

  const showNextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      if (allAnswered) setShowResults(true);
      return;
    }
    setQuestionIndex((index) => index + 1);
  };

  const currentIsCorrect = currentQuestion
    ? currentAnswer === currentQuestion.answerIndex
    : false;

  return (
    <div className="quiz-panel">
      <section className="quiz-stat-grid" aria-label="Skor Quizz">
        <div className="quiz-stat-card">
          <span>Terjawab</span>
          <strong>{answeredCount}<small> / {questions.length}</small></strong>
        </div>
        <div className="quiz-stat-card quiz-stat-correct">
          <span>Benar</span>
          <strong>{correctCount}</strong>
        </div>
        <div className="quiz-stat-card quiz-stat-wrong">
          <span>Salah</span>
          <strong>{wrongCount}</strong>
        </div>
        <div className="quiz-stat-card quiz-stat-score">
          <span>Skor</span>
          <strong>{score}<small> / 100</small></strong>
        </div>
        <div className="quiz-stat-card quiz-stat-accuracy">
          <span>Akurasi</span>
          <strong>{accuracy}%</strong>
        </div>
      </section>

      <section className="quiz-filters">
        <label className="quiz-filter">
          <span>Pilih Bagian Pembelajaran</span>
          <select
            value={categoryFilter}
            onChange={(event) => changeCategory(event.target.value as CategoryFilter)}
          >
            <option value="all">Semua Bagian</option>
            {quizCategories.map((category) => (
              <option value={category.id} key={category.id}>
                {category.title} · {category.arabic}
              </option>
            ))}
          </select>
        </label>
        <label className="quiz-filter">
          <span>Pilih Bait / Nomor Bagian</span>
          <select value={partFilter} onChange={(event) => changePart(event.target.value)}>
            <option value="all">Semua bait / bagian</option>
            {partOptions.map((part) => (
              <option value={part.key} key={part.key}>{part.label}</option>
            ))}
          </select>
        </label>
      </section>

      {questionBank.length === 0 ? (
        <div className="quiz-empty study-card" role="status">
          <Sparkles size={22} />
          <p>Soal Quizz untuk materi ini belum tersedia.</p>
          <button className="secondary-button" type="button" onClick={onBack}>
            <BookOpenText size={16} /> Kembali ke Materi
          </button>
        </div>
      ) : questions.length === 0 ? (
        <div className="quiz-empty study-card" role="status">
          <p>Belum ada soal dari pilihan bagian ini. Coba pilih kategori atau bait lainnya.</p>
        </div>
      ) : isComplete ? (
        <section className="quiz-results study-card" aria-live="polite">
          <div className="quiz-result-icon"><Sparkles size={25} /></div>
          <p className="eyebrow">HASIL QUIZZ</p>
          <h3>Perjalanan belajarmu hebat!</h3>
          <p className="quiz-result-score">
            {correctCount} dari {questions.length} jawaban benar · skor {score}/100 · akurasi {accuracy}%
          </p>
          <div className="quiz-stars" aria-label={`${starsEarned} dari 3 bintang`}>
            {[0, 1, 2].map((star) => (
              <Star
                key={star}
                size={30}
                fill={star < starsEarned ? "currentColor" : "none"}
                className={star < starsEarned ? "is-earned" : ""}
              />
            ))}
          </div>
          <h4>Ketepatan per bagian</h4>
          <div className="quiz-category-results">
            {categoryResults.map((result) => (
              <div className="quiz-category-result" key={result.id}>
                <span>
                  {result.title}
                  <span className="arabic-inline" dir="rtl"> {result.arabic}</span>
                </span>
                <strong>
                  {result.correct}/{result.total} · {result.accuracy}%
                </strong>
              </div>
            ))}
          </div>
          <div className="quiz-result-actions">
            <button className="secondary-button" type="button" onClick={resetScope}>
              <RotateCcw size={16} /> Ulangi Quizz
            </button>
            <button className="primary-button" type="button" onClick={onBack}>
              <BookOpenText size={16} /> Kembali ke Materi
            </button>
          </div>
        </section>
      ) : currentQuestion ? (
        <div className="quiz-workspace">
          <section className="quiz-question-card" aria-label="Soal Quizz">
            <div className="quiz-question-header">
              <div className="quiz-question-badges">
                <span className="quiz-number-badge">Soal #{questionIndex + 1}</span>
                <span className="quiz-category-badge">
                  {currentQuestion.categoryArabic} · {currentQuestion.categoryTitle}
                </span>
                <span className="quiz-subtopic-badge">
                  {currentQuestion.subtopic}
                </span>
              </div>
              <span className={`quiz-answer-status ${currentAnswer !== undefined ? (currentIsCorrect ? "is-correct" : "is-wrong") : ""}`}>
                {currentAnswer === undefined
                  ? "Belum dijawab"
                  : currentIsCorrect
                    ? "✓ Dijawab Benar"
                    : "✕ Dijawab Salah"}
              </span>
            </div>

            <div className="quiz-question-content">
              <div className="quiz-question-source">
                <span>Asal bagian: {currentQuestion.sourceSection}</span>
                <span>{currentQuestion.sourceLabel} · No. {currentQuestion.sourceNumber}</span>
              </div>
              <p className="arabic-copy quiz-question-text" dir="rtl">
                {currentQuestion.questionArabic}
              </p>
              {currentQuestion.questionIndonesian && (
                <p className="quiz-question-translation" lang="id" dir="ltr">
                  {currentQuestion.questionIndonesian}
                </p>
              )}
              {currentQuestion.contextArabic && (
                <p className="arabic-copy quiz-context-text" dir="rtl">
                  {currentQuestion.contextArabic}
                </p>
              )}

              <div className="quiz-options" dir="rtl">
                {currentQuestion.choices.map((choice, index) => {
                  const isAnswered = currentAnswer !== undefined;
                  const isCorrect = index === currentQuestion.answerIndex;
                  const isSelected = currentAnswer === index;
                  const stateClass = isAnswered
                    ? isCorrect
                      ? "is-correct"
                      : isSelected
                        ? "is-wrong"
                        : "is-muted"
                    : "";
                  return (
                    <button
                      className={`quiz-option ${stateClass}`}
                      type="button"
                      key={`${currentQuestion.id}:${index}`}
                      onClick={() => chooseAnswer(index)}
                      disabled={isAnswered}
                    >
                      <span className="quiz-option-letter">{optionLetters[index]}</span>
                      <span className="quiz-option-copy">
                        {choice.arabic && (
                          <span className="quiz-option-arabic arabic-copy" lang="ar" dir="rtl">
                            {choice.arabic}
                          </span>
                        )}
                        {choice.indonesian && (
                          <span className="quiz-option-translation" lang="id" dir="ltr">
                            {choice.indonesian}
                          </span>
                        )}
                      </span>
                      {isAnswered && isCorrect && <CheckCircle2 size={19} />}
                      {isAnswered && isSelected && !isCorrect && <CircleX size={19} />}
                    </button>
                  );
                })}
              </div>

              {currentAnswer !== undefined && (
                <div className={`quiz-feedback ${currentIsCorrect ? "is-success" : "is-try-again"}`} role="status">
                  <div className="quiz-feedback-heading">
                    {currentIsCorrect ? <CheckCircle2 size={19} /> : <CircleX size={19} />}
                    <strong>
                      {currentIsCorrect
                        ? "🎉 Jawaban Anda Benar!"
                        : `❌ Kurang tepat · Jawaban benar: ${optionLetters[currentQuestion.answerIndex]}`}
                    </strong>
                    <span className="arabic-inline" dir="rtl">
                      {currentIsCorrect ? "أَحْسَنْتَ! إِجَابَةٌ صَحِيحَةٌ" : "لَا بَأْسَ، حَاوِلْ مَرَّةً أُخْرَى"}
                    </span>
                  </div>
                  <div className="quiz-explanations">
                    {currentQuestion.explanationArabic && (
                      <div className="quiz-explanation-block" dir="rtl">
                        <span className="arabic-inline">السَّبَبُ وَالتَّعْلِيلُ</span>
                        <p className="arabic-copy">{currentQuestion.explanationArabic}</p>
                      </div>
                    )}
                    <div className="quiz-explanation-block">
                      <span>Penjelasan dan alasan jawaban</span>
                      <p>{currentQuestion.explanationIndonesian}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="quiz-bottom-navigation">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))}
                  disabled={questionIndex === 0}
                >
                  <ArrowLeft size={16} /> Sebelumnya
                </button>
                <span className="quiz-progress-count">
                  {questionIndex + 1} dari {questions.length} · No. {currentQuestion.sourceNumber}
                </span>
                <button
                  className="primary-button"
                  type="button"
                  onClick={showNextQuestion}
                  disabled={questionIndex === questions.length - 1 && !allAnswered}
                >
                  {questionIndex === questions.length - 1 ? "Lihat hasil" : "Berikutnya"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </section>

          <aside className="quiz-navigator">
            <div className="quiz-navigator-heading">
              <div>
                <h3>Navigasi Soal</h3>
                <p className="arabic-inline" dir="rtl">خَرِيطَةُ الأَسْئِلَةِ</p>
              </div>
              <span>{answeredCount}/{questions.length}</span>
            </div>
            <div className="quiz-navigator-legend">
              <span><i className="is-correct" /> Benar</span>
              <span><i className="is-wrong" /> Salah</span>
              <span><i /> Belum</span>
            </div>
            <div className="quiz-question-grid">
              {questions.map((question, index) => {
                const answer = answers[question.id];
                const status = answer === undefined
                  ? ""
                  : answer === question.answerIndex
                    ? "is-correct"
                    : "is-wrong";
                return (
                  <button
                    className={`quiz-grid-item ${status} ${index === questionIndex ? "is-current" : ""}`}
                    type="button"
                    key={question.id}
                    onClick={() => setQuestionIndex(index)}
                    aria-label={`Soal ${index + 1}, ${question.sourceLabel}${status ? `, ${status === "is-correct" ? "benar" : "salah"}` : ", belum dijawab"}`}
                    aria-current={index === questionIndex ? "step" : undefined}
                    title={`${question.sourceLabel} · ${question.categoryTitle}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
            <div className="quiz-navigator-progress">
              <span>Progres bagian terpilih</span>
              <strong>{Math.round(progress)}%</strong>
              <div className="quiz-progress-track" role="progressbar" aria-valuenow={answeredCount} aria-valuemax={questions.length}>
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
