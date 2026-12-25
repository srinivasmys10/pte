/**
 * Category rules quizzes — 50 questions per category (26 × 50 = 1,300).
 * Keys are `${section}/${slug}` from src/data/mocks/categories.js.
 * Each question is auto-graded and carries an accurate rationale.
 */
import speakingPersonalIntro from "./quizzes/speaking/personal-intro.js";
import speakingReadAloud from "./quizzes/speaking/read-aloud.js";
import speakingRepeatSentence from "./quizzes/speaking/repeat-sentence.js";
import speakingDescribeImage from "./quizzes/speaking/describe-image.js";
import speakingRetellLecture from "./quizzes/speaking/retell-lecture.js";
import speakingAnswerShort from "./quizzes/speaking/answer-short.js";
import speakingSummarizeGroupDiscussion from "./quizzes/speaking/summarize-group-discussion.js";
import speakingRespondToSituation from "./quizzes/speaking/respond-to-situation.js";
import writingSummarizeWrittenText from "./quizzes/writing/summarize-written-text.js";
import writingWriteEssay from "./quizzes/writing/write-essay.js";
import writingWriteFromDictation from "./quizzes/writing/write-from-dictation.js";
import writingSummarizeSpokenText from "./quizzes/writing/summarize-spoken-text.js";
import readingFibDropdown from "./quizzes/reading/fib-dropdown.js";
import readingFibDragDrop from "./quizzes/reading/fib-drag-drop.js";
import readingSwtReading from "./quizzes/reading/swt-reading.js";
import readingReorderParagraph from "./quizzes/reading/reorder-paragraph.js";
import readingMcqMultiple from "./quizzes/reading/mcq-multiple.js";
import readingMcqSingle from "./quizzes/reading/mcq-single.js";
import listeningSummarizeSpokenText from "./quizzes/listening/summarize-spoken-text.js";
import listeningMcqMultiple from "./quizzes/listening/mcq-multiple.js";
import listeningFibTypeIn from "./quizzes/listening/fib-type-in.js";
import listeningHighlightCorrectSummary from "./quizzes/listening/highlight-correct-summary.js";
import listeningMcqSingle from "./quizzes/listening/mcq-single.js";
import listeningSelectMissingWord from "./quizzes/listening/select-missing-word.js";
import listeningHighlightIncorrectWords from "./quizzes/listening/highlight-incorrect-words.js";
import listeningWriteFromDictation from "./quizzes/listening/write-from-dictation.js";

export const CATEGORY_QUIZZES = {
  "speaking/personal-intro": speakingPersonalIntro,
  "speaking/read-aloud": speakingReadAloud,
  "speaking/repeat-sentence": speakingRepeatSentence,
  "speaking/describe-image": speakingDescribeImage,
  "speaking/retell-lecture": speakingRetellLecture,
  "speaking/answer-short": speakingAnswerShort,
  "speaking/summarize-group-discussion": speakingSummarizeGroupDiscussion,
  "speaking/respond-to-situation": speakingRespondToSituation,
  "writing/summarize-written-text": writingSummarizeWrittenText,
  "writing/write-essay": writingWriteEssay,
  "writing/write-from-dictation": writingWriteFromDictation,
  "writing/summarize-spoken-text": writingSummarizeSpokenText,
  "reading/fib-dropdown": readingFibDropdown,
  "reading/fib-drag-drop": readingFibDragDrop,
  "reading/swt-reading": readingSwtReading,
  "reading/reorder-paragraph": readingReorderParagraph,
  "reading/mcq-multiple": readingMcqMultiple,
  "reading/mcq-single": readingMcqSingle,
  "listening/summarize-spoken-text": listeningSummarizeSpokenText,
  "listening/mcq-multiple": listeningMcqMultiple,
  "listening/fib-type-in": listeningFibTypeIn,
  "listening/highlight-correct-summary": listeningHighlightCorrectSummary,
  "listening/mcq-single": listeningMcqSingle,
  "listening/select-missing-word": listeningSelectMissingWord,
  "listening/highlight-incorrect-words": listeningHighlightIncorrectWords,
  "listening/write-from-dictation": listeningWriteFromDictation,
};

export default CATEGORY_QUIZZES;
