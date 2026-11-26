// Client-Side Offline AI Tutor Answering Engine
// Delivers fast (<15ms), 100% textbook-grounded answers in offline & low-bandwidth environments.

import { OFFLINE_KNOWLEDGE_BASE, OfflineConcept } from './offlineTutorKnowledge';
import { getOfflineLessons } from './indexedDB';

export interface OfflineAnswerResult {
  answer: string;
  language: string;
  sources: { name: string }[];
  isOffline: boolean;
  conceptFound: boolean;
  topicTitle?: string;
}

// Common question stop words in English and Telugu
const STOP_WORDS = new Set([
  'what', 'is', 'the', 'of', 'and', 'a', 'an', 'in', 'to', 'for', 'are', 'how', 'why',
  'explain', 'define', 'definition', 'formula', 'unit', 'example', 'give', 'tell', 'about',
  'ఏమిటి', 'అంటే', 'మరియు', 'యొక్క', 'గురించి', 'వివరించండి', 'సూత్రం', 'ప్రమాణం', 'ఉదాహరణ'
]);

function extractKeywords(text: string): string[] {
  const normalized = text.toLowerCase()
    .replace(/[?,.!:;()\[\]{}"'\-+=/]/g, ' ')
    .trim();

  return normalized.split(/\s+/)
    .filter(word => word.length > 1 && !STOP_WORDS.has(word));
}

export async function queryOfflineTutor(
  question: string,
  language: 'TELUGU' | 'ENGLISH' = 'ENGLISH'
): Promise<OfflineAnswerResult> {
  const isTelugu = language === 'TELUGU';
  const qLower = question.toLowerCase().trim();
  const keywords = extractKeywords(question);

  let bestMatch: OfflineConcept | null = null;
  let highestScore = 0;

  // 1. Search in preloaded AP Board Knowledge Base
  for (const concept of OFFLINE_KNOWLEDGE_BASE) {
    let score = 0;

    // Check exact topic string match
    if (qLower.includes(concept.topic.toLowerCase()) || qLower.includes(concept.topicTelugu)) {
      score += 15;
    }

    // Check keyword matches
    for (const kw of concept.keywords) {
      const kwLower = kw.toLowerCase();
      if (qLower.includes(kwLower)) {
        score += 8;
      }
      for (const userWord of keywords) {
        if (userWord === kwLower || kwLower.includes(userWord) || userWord.includes(kwLower)) {
          score += 4;
        }
      }
    }

    // Check subject mention
    if (qLower.includes(concept.subject.toLowerCase()) || qLower.includes(concept.subjectTelugu)) {
      score += 2;
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = concept;
    }
  }

  // 2. If score is high enough, format the verified offline answer
  if (bestMatch && highestScore >= 6) {
    const topic = isTelugu ? bestMatch.topicTelugu : bestMatch.topic;
    const explanation = isTelugu ? bestMatch.explanationTe : bestMatch.explanationEn;
    const example = isTelugu ? bestMatch.exampleTe : bestMatch.exampleEn;

    let responseMarkdown = `### ⚡ ${topic}\n\n${explanation}\n\n`;

    if (bestMatch.formula) {
      responseMarkdown += isTelugu
        ? `**సూత్రం (Formula):** \`${bestMatch.formula}\`\n\n`
        : `**Formula:** \`${bestMatch.formula}\`\n\n`;
    }

    if (bestMatch.unit) {
      responseMarkdown += isTelugu
        ? `**SI ప్రమాణం (Unit):** ${bestMatch.unit}\n\n`
        : `**SI Unit:** ${bestMatch.unit}\n\n`;
    }

    if (example) {
      responseMarkdown += isTelugu
        ? `**నిత్యజీవిత ఉదాహరణ:** ${example}\n\n`
        : `**Daily Life Example:** ${example}\n\n`;
    }

    responseMarkdown += `---\n💡 *${isTelugu
      ? 'ఆఫ్‌లైన్ వెరిఫైడ్ సమాధానం - ఆంధ్రప్రదేశ్ స్టేట్ బోర్డు సిలబస్ ఆధారంగా తయారుచేయబడింది.'
      : 'Offline Verified Answer - Grounded in Andhra Pradesh State Board Syllabus.'}*`;

    return {
      answer: responseMarkdown,
      language,
      sources: [{ name: bestMatch.source }],
      isOffline: true,
      conceptFound: true,
      topicTitle: topic
    };
  }

  // 3. Fallback: Search in user's downloaded IndexedDB lessons
  try {
    const offlineLessons = await getOfflineLessons();
    for (const lesson of offlineLessons) {
      const content = isTelugu && lesson.lessonContentTelugu ? lesson.lessonContentTelugu : lesson.lessonContent;
      const title = lesson.lessonTitle.toLowerCase();
      const topicName = (lesson.topicName || '').toLowerCase();

      let lessonScore = 0;
      for (const word of keywords) {
        if (title.includes(word) || topicName.includes(word)) {
          lessonScore += 6;
        }
        if (content.toLowerCase().includes(word)) {
          lessonScore += 2;
        }
      }

      if (lessonScore >= 4) {
        const snippet = content.substring(0, 450) + '...';
        const answer = isTelugu
          ? `### ⚡ పాఠం నుండి సమాచారం: ${lesson.lessonTitle}\n\n${snippet}\n\n---\n*మీ డివైస్‌లో సేవ్ చేయబడిన ఆఫ్‌లైన్ పాఠం నుండి సేకరించబడింది.*`
          : `### ⚡ Extracted from Lesson: ${lesson.lessonTitle}\n\n${snippet}\n\n---\n*Retrieved locally from your downloaded offline lesson.*`;

        return {
          answer,
          language,
          sources: [{ name: `${lesson.subjectName} - ${lesson.lessonTitle}` }],
          isOffline: true,
          conceptFound: true,
          topicTitle: lesson.lessonTitle
        };
      }
    }
  } catch (err) {
    console.warn('Could not query IndexedDB lessons for tutor query:', err);
  }

  // 4. Clean guidance response when question is outside stored knowledge
  const fallbackSuggestions = isTelugu
    ? [
        'బలం అంటే ఏమిటి? (What is Force?)',
        'పీడనం మరియు దాని సూత్రం (Pressure & Formula)',
        'ఘర్షణ అంటే ఏమిటి? (What is Friction?)',
        'న్యూటన్ చలన నియమాలు (Newton Laws)',
        'ఓమ్ నియమం (Ohm\'s Law)',
        'కిరణజన్య సంయోగక్రియ (Photosynthesis)',
        'సూక్ష్మజీవులు (Microorganisms)'
      ]
    : [
        'What is Force and its SI unit?',
        'Define Pressure and its formula',
        'What is Friction and how to reduce it?',
        'Explain Newton\'s Three Laws of Motion',
        'State Ohm\'s Law and Resistance formula',
        'What is Photosynthesis?',
        'Beneficial and Harmful Microorganisms'
      ];

  const guidanceText = isTelugu
    ? `### ⚡ ఆఫ్‌లైన్ AI ట్యూటర్\n\nమీ ప్రశ్న **"${question}"** కు సంబంధించిన ఖచ్చితమైన సమాచారం ప్రస్తుతం ఆఫ్‌లైన్ నిల్వలో దొరకలేదు.\n\n` +
      `**మీరు ఈ క్రింది ముఖ్యమైన అంశాలను అడగవచ్చు:**\n` +
      fallbackSuggestions.map(s => `- ${s}`).join('\n') +
      `\n\n💡 *ఇంటర్నెట్ కనెక్ట్ అయినప్పుడు లేదా సంబంధిత పాఠాన్ని డౌన్‌లోడ్ చేసినప్పుడు మరిన్ని సమాధానాలు పొందవచ్చు.*`
    : `### ⚡ Offline AI Tutor\n\nNo exact textbook match for **"${question}"** was found in local offline storage.\n\n` +
      `**You can ask about any of these verified AP Board concepts offline:**\n` +
      fallbackSuggestions.map(s => `- ${s}`).join('\n') +
      `\n\n💡 *Connect to the internet or download relevant lessons to explore broader topics.*`;

  return {
    answer: guidanceText,
    language,
    sources: [{ name: 'AP State Board Core Syllabus' }],
    isOffline: true,
    conceptFound: false
  };
}
