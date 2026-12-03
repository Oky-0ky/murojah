"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Eye,
  EyeOff,
  Feather,
  Languages,
  Library,
  ListOrdered,
  MessageCircle,
  PenLine,
  ScrollText,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  learningLevels,
  learningMaterials,
  type BranchId,
  type LearningMaterial,
  type LevelId,
  type LessonEntry,
} from "./materials-data";
import QuizPanel from "./quiz-panel";

type Screen = "home" | "level" | "lesson";
type LessonSection = "biography" | "titles" | "text" | "vocabulary" | "syarah" | "balaghah" | "quiz";
type StudySection = Exclude<LessonSection, "quiz">;

const sectionMenu: {
  id: LessonSection;
  title: string;
  arabic: string;
  icon: LucideIcon;
}[] = [
  { id: "biography", title: "Muqodimah", arabic: "المقدمة", icon: UserRound },
  { id: "titles", title: "Judul Bait", arabic: "عنوان الأبيات", icon: ListOrdered },
  { id: "text", title: "Teks Bait", arabic: "نص الأبيات", icon: BookOpenText },
  { id: "vocabulary", title: "Ma'ani Al-Mufradat", arabic: "معاني المفردات", icon: Languages },
  { id: "syarah", title: "Syarah Ijmali Bait", arabic: "الشرح الإجمالي للأبيات", icon: MessageCircle },
  { id: "balaghah", title: "Balaghah", arabic: "البلاغة", icon: Sparkles },
  { id: "quiz", title: "Quizz", arabic: "اختبار", icon: CircleHelp },
];

const branchMenu: { id: BranchId; title: string; arabic: string }[] = [
  { id: "bayan", title: "Ilmu Bayan", arabic: "علم البيان" },
  { id: "maani", title: "Ilmu Ma'ani", arabic: "علم المعاني" },
  { id: "badi", title: "Ilmu Badi'", arabic: "علم البديع" },
];

const materialIcons: Record<string, LucideIcon> = {
  "ibn-al-rumi": Feather,
  "aroka-ashiyyal-dami": ScrollText,
  "maqamah-madhiriyyah": BookMarked,
  "syair-al-mutanabbi": PenLine,
  "al-jabal-ibnu-khafajah": Library,
  "risalah-jiddiyyah": BookOpenText,
  "risalah-hazliyyah": ScrollText,
};

const levelStyles: Record<LevelId, { card: string; badge: string; icon: string }> = {
  mustawa4: {
    card: "level-card level-card-four",
    badge: "level-badge level-badge-four",
    icon: "level-icon level-icon-four",
  },
  mustawa5: {
    card: "level-card level-card-five",
    badge: "level-badge level-badge-five",
    icon: "level-icon level-icon-five",
  },
  tadribat: {
    card: "level-card level-card-tadribat",
    badge: "level-badge level-badge-tadribat",
    icon: "level-icon level-icon-tadribat",
  },
};

const levelIcons: Record<LevelId, LucideIcon> = {
  mustawa4: Feather,
  mustawa5: Library,
  tadribat: PenLine,
};

function EmptyContent({ children = "Belum ada bagian ini pada sumber materi." }: { children?: string }) {
  return <div className="empty-content">{children}</div>;
}

function ArabicText({ children, className = "" }: { children?: string; className?: string }) {
  if (!children) return null;
  return <p className={`arabic-copy ${className}`} dir="rtl">{children}</p>;
}

function EntryNavigation({
  entries,
  activeIndex,
  onChange,
}: {
  entries: LessonEntry[];
  activeIndex: number;
  onChange: (index: number) => void;
}) {
  return (
    <div className="entry-navigation">
      <button
        className="icon-button"
        type="button"
        onClick={() => onChange(Math.max(0, activeIndex - 1))}
        disabled={activeIndex === 0}
        aria-label="Materi sebelumnya"
      >
        <ChevronLeft size={18} />
      </button>
      <span>{entries[activeIndex]?.heading ?? ""}</span>
      <span className="entry-count">
        {String(activeIndex + 1).padStart(2, "0")} / {String(entries.length).padStart(2, "0")}
      </span>
      <button
        className="icon-button"
        type="button"
        onClick={() => onChange(Math.min(entries.length - 1, activeIndex + 1))}
        disabled={activeIndex === entries.length - 1}
        aria-label="Materi berikutnya"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

function VocabularyContent({ entry }: { entry: LessonEntry }) {
  if (entry.vocabularyText) {
    return <pre className="source-text" dir="auto">{entry.vocabularyText}</pre>;
  }
  if (!entry.vocabulary.length) return <EmptyContent />;

  return (
    <div className="vocabulary-list">
      {entry.vocabulary.map((item, index) => (
        <article className="vocabulary-item" key={`${item.word}-${index}`}>
          <ArabicText className="vocabulary-word">{item.word}</ArabicText>
          {item.arabicMeaning && <p className="meaning-copy" dir="auto">{item.arabicMeaning}</p>}
          {item.indonesian && <p className="translation-copy">{item.indonesian}</p>}
        </article>
      ))}
    </div>
  );
}

function BalaghahContent({
  material,
  entry,
  branch,
  onBranchChange,
}: {
  material: LearningMaterial;
  entry: LessonEntry;
  branch: BranchId;
  onBranchChange: (branch: BranchId) => void;
}) {
  const branchItems = entry.balaghah[branch] ?? [];

  return (
    <>
      {entry.balaghahSummary && entry.balaghahSummary.length > 0 && (
        <div className="study-card balaghah-summary-card">
          <p className="source-label">Ringkasan Balaghah</p>
          <ul className="balaghah-summary-list">
            {entry.balaghahSummary.map((summary, index) => (
              <li key={`${index}-${summary}`}>{summary}</li>
            ))}
          </ul>
        </div>
      )}
      {entry.balaghahGeneral && (
        <div className="study-card">
          <p className="source-label">Balaghah</p>
          <ArabicText>{entry.balaghahGeneral.arabic}</ArabicText>
          {entry.balaghahGeneral.indonesian && (
            <p className="translation-copy">{entry.balaghahGeneral.indonesian}</p>
          )}
        </div>
      )}
      <div className="branch-tabs" role="tablist" aria-label="Cabang ilmu Balaghah">
        {branchMenu.map((item) => (
          <button
            className={`branch-tab ${branch === item.id ? "is-active" : ""}`}
            key={item.id}
            type="button"
            role="tab"
            aria-selected={branch === item.id}
            onClick={() => onBranchChange(item.id)}
          >
            <span>{item.title}</span>
            <span className="arabic-inline" dir="rtl">{item.arabic}</span>
          </button>
        ))}
      </div>

      {material.balaghahPrelude && (
        <pre className="source-text source-note" dir="auto">{material.balaghahPrelude}</pre>
      )}
      {branchItems.map((item, index) => (
        <article className="study-card balaghah-card" key={`${branch}-${index}`}>
          {item.title && <h3>{item.title}</h3>}
          {item.location && <p className="source-label">Lokasi: {item.location}</p>}
          {item.example && (
            <div className="balaghah-example">
              <p className="source-label">Contoh</p>
              <p className="balaghah-example-text" dir="auto">{item.example}</p>
            </div>
          )}
          {item.raw && <pre className="source-text" dir="auto">{item.raw}</pre>}
          {item.arabic && <ArabicText>{item.arabic}</ArabicText>}
          {item.indonesian && <p className="translation-copy">{item.indonesian}</p>}
        </article>
      ))}
      {!branchItems.length && (
        <div className="empty-content balaghah-empty" role="status">
          <span className="arabic-inline" dir="rtl">لا يوجد</span>
          <span>Tidak ada analisis pada cabang ini.</span>
        </div>
      )}
    </>
  );
}

function LessonBody({
  material,
  entry,
  section,
  activeIndex,
  onTitleSelect,
  branch,
  onBranchChange,
}: {
  material: LearningMaterial;
  entry: LessonEntry;
  section: StudySection;
  activeIndex: number;
  onTitleSelect: (index: number) => void;
  branch: BranchId;
  onBranchChange: (branch: BranchId) => void;
}) {
  if (section === "biography") {
    if (!material.muqodimah?.length && !material.biography?.length) {
      return (
        <div className="biography-card study-card">
          {material.author && <p className="source-label">{material.author}</p>}
          <EmptyContent>Muqodimah tidak tersedia pada sumber materi ini.</EmptyContent>
        </div>
      );
    }
    return (
      <div className="study-card biography-card">
        {material.author && <p className="source-label">{material.author}</p>}
        {material.muqodimah?.length
          ? material.muqodimah.map((item, index) => (
              <section
                className={`muqodimah-item ${item.is_heading ? "muqodimah-item-heading" : ""}`}
                key={`${index}-${item.indonesia}`}
              >
                {item.is_heading ? (
                  <>
                    <ArabicText className="muqodimah-heading-arabic">{item.arab}</ArabicText>
                    <h3 className="biography-heading">{item.indonesia}</h3>
                  </>
                ) : (
                  <>
                    <ArabicText className="muqodimah-arabic">{item.arab}</ArabicText>
                    <p className="translation-copy">{item.indonesia}</p>
                  </>
                )}
              </section>
            ))
          : material.biography?.map((paragraph, index) => (
              <p className={index === 0 ? "biography-heading" : "translation-copy"} key={`${index}-${paragraph}`}>
                {paragraph}
              </p>
            ))}
      </div>
    );
  }

  if (section === "titles") {
    return (
      <div className="title-list">
        {material.entries.map((item, index) => (
          <button
            className={`title-item ${activeIndex === index ? "is-active" : ""}`}
            key={`${item.number}-${item.heading}`}
            type="button"
            onClick={() => onTitleSelect(index)}
          >
            <span className="title-number">{String(index + 1).padStart(2, "0")}</span>
            <span>{item.heading}</span>
            <ArrowRight size={17} />
          </button>
        ))}
      </div>
    );
  }

  if (section === "text") {
    return (
      <div className="study-card text-card">
        {material.prelude && <pre className="source-text source-note" dir="auto">{material.prelude}</pre>}
        {entry.arabicText && <ArabicText className="poem-text">{entry.arabicText}</ArabicText>}
        {entry.translation && <p className="translation-copy poem-translation">{entry.translation}</p>}
        {entry.questionArabic && <ArabicText className="poem-text">{entry.questionArabic}</ArabicText>}
        {entry.questionIndonesian && <p className="translation-copy poem-translation">{entry.questionIndonesian}</p>}
        {!entry.arabicText && !entry.questionArabic && <EmptyContent />}
        {entry.sourceText && (
          <details className="source-details">
            <summary>Tampilkan isi sumber bagian ini</summary>
            <pre className="source-text" dir="auto">{entry.sourceText}</pre>
          </details>
        )}
      </div>
    );
  }

  if (section === "vocabulary") return <VocabularyContent entry={entry} />;

  if (section === "syarah") {
    const hasAnswer = entry.answerArabic || entry.answerIndonesian;
    if (!entry.syarahArabic && !entry.syarahIndonesian && !entry.syarahText && !hasAnswer) {
      return <EmptyContent />;
    }
    return (
      <div className="study-card">
        {entry.syarahText && <pre className="source-text" dir="auto">{entry.syarahText}</pre>}
        {entry.syarahArabic && <ArabicText className="explanation-text">{entry.syarahArabic}</ArabicText>}
        {entry.syarahIndonesian && <p className="translation-copy">{entry.syarahIndonesian}</p>}
        {entry.answerArabic && (
          <>
            <p className="source-label answer-label">Jawaban Arab</p>
            <ArabicText>{entry.answerArabic}</ArabicText>
          </>
        )}
        {entry.answerIndonesian && (
          <>
            <p className="source-label answer-label">Jawaban Indonesia</p>
            <p className="translation-copy">{entry.answerIndonesian}</p>
          </>
        )}
      </div>
    );
  }

  return (
    <BalaghahContent
      material={material}
      entry={entry}
      branch={branch}
      onBranchChange={onBranchChange}
    />
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeLevel, setActiveLevel] = useState<LevelId>("mustawa4");
  const [activeMaterialId, setActiveMaterialId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<LessonSection>("biography");
  const [lastStudySection, setLastStudySection] = useState<StudySection>("biography");
  const [activeEntryIndex, setActiveEntryIndex] = useState(0);
  const [activeBranch, setActiveBranch] = useState<BranchId>("bayan");
  const [showTadribatAnswers, setShowTadribatAnswers] = useState(false);

  const currentLevel = learningLevels.find((level) => level.id === activeLevel) ?? learningLevels[0];
  const currentMaterial = learningMaterials.find((material) => material.id === activeMaterialId);
  const ActiveLevelIcon = levelIcons[activeLevel];
  const ActiveMaterialIcon = currentMaterial ? materialIcons[currentMaterial.id] ?? BookOpenText : BookOpenText;
  const activeEntry = currentMaterial?.entries[activeEntryIndex];
  const levelMaterials = useMemo(
    () => currentLevel.materialIds
      .map((id) => learningMaterials.find((material) => material.id === id))
      .filter((material): material is LearningMaterial => Boolean(material)),
    [currentLevel],
  );

  const openLevel = (level: LevelId) => {
    setActiveLevel(level);
    setScreen("level");
  };

  const openMaterial = (material: LearningMaterial) => {
    setActiveLevel(material.level);
    setActiveMaterialId(material.id);
    setActiveSection("biography");
    setLastStudySection("biography");
    setActiveEntryIndex(0);
    setActiveBranch("bayan");
    setShowTadribatAnswers(false);
    setScreen("lesson");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setScreen("home");
    setActiveMaterialId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBackToLevel = () => {
    setScreen("level");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeEntry = (index: number) => {
    setActiveEntryIndex(index);
    setShowTadribatAnswers(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectLessonSection = (section: LessonSection) => {
    if (section !== "quiz") setLastStudySection(section);
    setActiveSection(section);
  };

  return (
    <main className="learning-app">
      <header className="site-header">
        <button className="brand" type="button" onClick={goHome} aria-label="Kembali ke halaman utama">
          <span className="brand-mark"><BookOpenText size={22} /></span>
          <span>
            <span className="brand-title">Rihlah Adabiyyah</span>
            <span className="brand-caption">Pembelajaran Sastra Arab</span>
          </span>
        </button>
        <div className="header-note">
          <Sparkles size={16} />
          <span>Belajar dengan nyaman, selangkah demi selangkah</span>
        </div>
      </header>

      <div className="app-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <button type="button" onClick={goHome} aria-current={screen === "home" ? "page" : undefined}>Beranda</button>
          {screen !== "home" && (
            <>
              <span aria-hidden="true">/</span>
              <button type="button" onClick={goBackToLevel} aria-current={screen === "level" ? "page" : undefined}>
                {currentLevel.title}
              </button>
            </>
          )}
          {screen === "lesson" && currentMaterial && (
            <>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{currentMaterial.title}</span>
            </>
          )}
        </nav>

        {screen === "home" && (
          <section className="home-screen">
            <div className="home-intro">
              <span className="eyebrow"><span className="eyebrow-dot" /> RUANG BELAJAR SASTRA ARAB</span>
              <h1>Jelajahi keindahan <span>sastra Arab</span></h1>
              <p>Pilih tingkat atau menu latihan untuk melihat materi yang tersedia.</p>
            </div>

            <div className="level-grid">
              {learningLevels.map((level) => {
                const style = levelStyles[level.id];
                const Icon = levelIcons[level.id];
                return (
                  <button
                    className={style.card}
                    key={level.id}
                    type="button"
                    onClick={() => openLevel(level.id)}
                  >
                    <span className="level-card-top">
                      <span className={style.icon}><Icon size={28} strokeWidth={1.8} /></span>
                      <span className={style.badge}>{level.materialIds.length} materi</span>
                    </span>
                    <span className="level-arabic arabic-inline" dir="rtl">{level.arabicTitle}</span>
                    <span className="level-name">{level.title}</span>
                    <span className="level-description">{level.description}</span>
                    <span className="level-card-bottom">
                      <span>Lihat materi</span>
                      <ArrowRight size={19} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="home-footer">
              <BookMarked size={18} />
              <span>7 materi dalam 2 tingkat pembelajaran dan menu Tadribat</span>
            </div>
          </section>
        )}

        {screen === "level" && (
          <section className={`level-screen ${activeLevel}`}>
            <button className="back-link" type="button" onClick={goHome}>
              <ArrowLeft size={17} /> Kembali ke beranda
            </button>
            <div className="level-heading">
              <span className={levelStyles[activeLevel].icon}>
                <ActiveLevelIcon size={25} />
              </span>
              <div>
                <span className="arabic-inline level-heading-arabic" dir="rtl">{currentLevel.arabicTitle}</span>
                <h1>{currentLevel.description}</h1>
                <p>{levelMaterials.length} materi pembelajaran</p>
              </div>
            </div>
            <div className="material-grid">
              {levelMaterials.map((material, index) => {
                const Icon = materialIcons[material.id] ?? BookOpenText;
                return (
                  <article
                    className={`material-card material-card-tone-${(index % 3) + 1}`}
                    key={material.id}
                  >
                    <div className="material-card-top">
                      <span className="material-number" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="material-icon" aria-hidden="true">
                        <Icon size={27} strokeWidth={1.8} />
                      </span>
                    </div>
                    <div className="material-card-copy">
                      <h2>{material.title}</h2>
                      {material.arabicTitle && (
                        <p className="arabic-inline material-arabic-title" dir="rtl">{material.arabicTitle}</p>
                      )}
                      <p className="material-progress">{material.entries.length} bagian pembelajaran</p>
                    </div>
                    <button
                      className="learn-button"
                      type="button"
                      aria-label={`Pelajari ${material.title}`}
                      onClick={() => openMaterial(material)}
                    >
                      Pelajari <ArrowRight size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {screen === "lesson" && currentMaterial && activeEntry && (
          <section className={`lesson-screen ${activeLevel}`}>
            <button className="back-link" type="button" onClick={goBackToLevel}>
              <ArrowLeft size={17} /> Kembali ke daftar materi
            </button>

            <div className="lesson-heading">
              <span className="material-icon lesson-heading-icon">
                <ActiveMaterialIcon size={25} strokeWidth={1.8} />
              </span>
              <div>
                <p className="lesson-level-label">{currentLevel.title} · {currentMaterial.author ?? "Materi sastra Arab"}</p>
                <h1>{currentMaterial.title}</h1>
                {currentMaterial.arabicTitle && (
                  <p className="arabic-inline lesson-arabic-title" dir="rtl">{currentMaterial.arabicTitle}</p>
                )}
              </div>
            </div>

            {(currentMaterial.level === "tadribat" || activeSection !== "quiz") && (
              <EntryNavigation
                entries={currentMaterial.entries}
                activeIndex={activeEntryIndex}
                onChange={changeEntry}
              />
            )}

            {currentMaterial.level === "tadribat" ? (
              <section className="lesson-panel tadribat-quiz-panel">
                <div className="lesson-panel-heading">
                  <div>
                    <p className="eyebrow">SOAL {activeEntry.number}</p>
                    <h2>Soal dan Jawaban</h2>
                  </div>
                  {(activeEntry.answerArabic || activeEntry.answerIndonesian) && (
                    <button
                      className="tadribat-answer-toggle"
                      type="button"
                      onClick={() => setShowTadribatAnswers((visible) => !visible)}
                      aria-expanded={showTadribatAnswers}
                    >
                      {showTadribatAnswers ? <EyeOff size={17} /> : <Eye size={17} />}
                      {showTadribatAnswers ? "Sembunyikan jawaban" : "Tampilkan jawaban"}
                    </button>
                  )}
                </div>

                <div className="study-card tadribat-question-card">
                  <p className="source-label">Soal</p>
                  {activeEntry.questionArabic && <ArabicText className="poem-text">{activeEntry.questionArabic}</ArabicText>}
                  {activeEntry.questionIndonesian && (
                    <p className="translation-copy poem-translation">{activeEntry.questionIndonesian}</p>
                  )}
                  {!activeEntry.questionArabic && !activeEntry.questionIndonesian && <EmptyContent />}
                </div>

                {showTadribatAnswers && (
                  <div className="study-card tadribat-answer-card">
                    <p className="source-label">Jawaban</p>
                    {activeEntry.answerArabic && <ArabicText>{activeEntry.answerArabic}</ArabicText>}
                    {activeEntry.answerIndonesian && <p className="translation-copy">{activeEntry.answerIndonesian}</p>}
                  </div>
                )}

                <div className="panel-navigation">
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => changeEntry(Math.max(0, activeEntryIndex - 1))}
                    disabled={activeEntryIndex === 0}
                  >
                    <ArrowLeft size={16} /> Sebelumnya
                  </button>
                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => changeEntry(Math.min(currentMaterial.entries.length - 1, activeEntryIndex + 1))}
                    disabled={activeEntryIndex === currentMaterial.entries.length - 1}
                  >
                    Selanjutnya <ArrowRight size={16} />
                  </button>
                </div>
              </section>
            ) : (
              <div className="lesson-layout">
                <aside className="lesson-sidebar" aria-label="Menu pembelajaran">
                  <p className="sidebar-heading">Menu Pembelajaran</p>
                  {sectionMenu.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        className={`lesson-menu-item ${activeSection === item.id ? "is-active" : ""}`}
                        key={item.id}
                        type="button"
                        onClick={() => selectLessonSection(item.id)}
                        aria-current={activeSection === item.id ? "page" : undefined}
                      >
                        <Icon size={18} />
                        <span className="lesson-menu-copy">
                          <span>{item.title}</span>
                          <span className="arabic-inline" dir="rtl">{item.arabic}</span>
                        </span>
                      </button>
                    );
                  })}
                </aside>

                <section className="lesson-panel">
                  <div className="lesson-panel-heading">
                    <div>
                      <p className="eyebrow">
                        {activeSection === "quiz" ? "LATIHAN MATERI" : `BAGIAN ${activeEntry.number}`}
                      </p>
                      <h2>{sectionMenu.find((item) => item.id === activeSection)?.title}</h2>
                    </div>
                    <span className="panel-arabic arabic-inline" dir="rtl">
                      {sectionMenu.find((item) => item.id === activeSection)?.arabic}
                    </span>
                  </div>
                  {activeSection === "quiz" ? (
                    <QuizPanel
                      key={currentMaterial.id}
                      material={currentMaterial}
                      onBack={() => setActiveSection(lastStudySection)}
                    />
                  ) : (
                    <>
                      <LessonBody
                        material={currentMaterial}
                        entry={activeEntry}
                        section={activeSection}
                        activeIndex={activeEntryIndex}
                        onTitleSelect={(index) => {
                          setActiveEntryIndex(index);
                          selectLessonSection("text");
                        }}
                        branch={activeBranch}
                        onBranchChange={setActiveBranch}
                      />
                      <div className="panel-navigation">
                        <button
                          className="secondary-button"
                          type="button"
                          onClick={() => changeEntry(Math.max(0, activeEntryIndex - 1))}
                          disabled={activeEntryIndex === 0}
                        >
                          <ArrowLeft size={16} /> Sebelumnya
                        </button>
                        <button
                          className="primary-button"
                          type="button"
                          onClick={() => changeEntry(Math.min(currentMaterial.entries.length - 1, activeEntryIndex + 1))}
                          disabled={activeEntryIndex === currentMaterial.entries.length - 1}
                        >
                          Selanjutnya <ArrowRight size={16} />
                        </button>
                      </div>
                    </>
                  )}
                </section>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
