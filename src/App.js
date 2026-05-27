import React, { useState } from "react";

const PLAYERS = ["Shlomo", "Gedaliah", "Yitzchok"];
const CATEGORIES = ["Greetings", "Food", "Directions", "Shopping", "Emergency", "Personal"];

const PHRASES = [
  { id: 1,  category: "Greetings",  english: "Hello / Good day",             romaji: "Kon-nee-chee-wah" },
  { id: 2,  category: "Greetings",  english: "Good morning",                  romaji: "Oh-hi-oh goh-zai-mass" },
  { id: 3,  category: "Greetings",  english: "Good evening",                  romaji: "Kon-bahn-wah" },
  { id: 4,  category: "Greetings",  english: "Thank you",                     romaji: "Ah-ree-gah-toh goh-zai-mass" },
  { id: 5,  category: "Greetings",  english: "Excuse me / Sorry",             romaji: "Soo-mee-mah-sen" },
  { id: 6,  category: "Greetings",  english: "I don't understand",            romaji: "Wah-kah-ree-mah-sen" },
  { id: 7,  category: "Greetings",  english: "Do you speak English?",         romaji: "Ay-go gah hah-nah-seh-mass kah?" },
  { id: 8,  category: "Greetings",  english: "Please (requesting)",           romaji: "Oh-neh-gai-shee-mass" },

  { id: 9,  category: "Personal",   english: "My name is [NAME]",             romaji: "Wah-tah-shee no nah-mah-eh wah [NAME] dess" },
  { id: 10, category: "Personal",   english: "I am from America",             romaji: "Ah-meh-ree-kah kah-rah kee-mah-shtah" },
  { id: 11, category: "Personal",   english: "Nice to meet you",              romaji: "Hah-jee-meh-mah-shte" },
  { id: 12, category: "Personal",   english: "We are brothers",               romaji: "Wah-tah-shee-tah-chee wah kyoh-dai dess" },
  { id: 13, category: "Personal",   english: "Yes",                           romaji: "Hai  (sounds like 'Hi')" },
  { id: 14, category: "Personal",   english: "No",                            romaji: "Ee-eh" },

  { id: 15, category: "Food",       english: "Where is a good restaurant?",   romaji: "Ee reh-stoh-rahn wah doh-koh dess kah?" },
  { id: 16, category: "Food",       english: "One of this, please",           romaji: "Koh-reh oh hee-toh-tsoo koo-dah-sai" },
  { id: 17, category: "Food",       english: "The check, please",             romaji: "Oh-kai-keh oh-neh-gai-shee-mass" },
  { id: 18, category: "Food",       english: "This is delicious!",            romaji: "Oh-ee-shee!" },
  { id: 19, category: "Food",       english: "I can't eat pork",              romaji: "Boo-tah nee-koo wah tah-beh-rah-reh-mah-sen" },
  { id: 20, category: "Food",       english: "Is there meat in this?",        romaji: "Koh-reh nee nee-koo wah hi-teh ee-mass kah?" },
  { id: 21, category: "Food",       english: "Water, please",                 romaji: "Oh-mee-zoo koo-dah-sai" },
  { id: 22, category: "Food",       english: "Menu, please",                  romaji: "Meh-nyoo oh koo-dah-sai" },

  { id: 23, category: "Directions", english: "Where is the train station?",   romaji: "Eh-kee wah doh-koh dess kah?" },
  { id: 24, category: "Directions", english: "Turn right",                    romaji: "Mee-gee nee mah-gah-teh koo-dah-sai" },
  { id: 25, category: "Directions", english: "Turn left",                     romaji: "Hee-dah-ree nee mah-gah-teh koo-dah-sai" },
  { id: 26, category: "Directions", english: "How far is it?",                romaji: "Doh-noh koo-rai toh-ee dess kah?" },
  { id: 27, category: "Directions", english: "I am lost",                     romaji: "Mee-chee nee mah-yoi-mah-shtah" },
  { id: 28, category: "Directions", english: "Straight ahead",                romaji: "Mass-goo dess" },

  { id: 29, category: "Shopping",   english: "How much does this cost?",      romaji: "Ee-koo-rah dess kah?" },
  { id: 30, category: "Shopping",   english: "Do you accept credit cards?",   romaji: "Koo-reh-jee-toh kah-doh wah tsoo-kah-eh-mass kah?" },
  { id: 31, category: "Shopping",   english: "I'll take this",                romaji: "Koh-reh oh koo-dah-sai" },
  { id: 32, category: "Shopping",   english: "Too expensive",                 romaji: "Tah-kai dess neh" },
  { id: 33, category: "Shopping",   english: "Can I try this on?",            romaji: "Shee-chah-koo shte-moh ee dess kah?" },

  { id: 34, category: "Emergency",  english: "Help!",                         romaji: "Tah-soo-keh-teh!" },
  { id: 35, category: "Emergency",  english: "Call the police",               romaji: "Keh-sah-tsoo oh yon-deh koo-dah-sai" },
  { id: 36, category: "Emergency",  english: "I need a doctor",               romaji: "Ee-shah gah hits-yoh dess" },
  { id: 37, category: "Emergency",  english: "I am sick",                     romaji: "Kee-boon gah wah-roo-ee dess" },
  { id: 38, category: "Emergency",  english: "I lost my passport",            romaji: "Pah-soo-poh-toh oh nah-koo-shee-mah-shtah" },
];

// Japanese text for TTS only (not displayed)
const TTS_TEXT = {
  1: "こんにちは", 2: "おはようございます", 3: "こんばんは", 4: "ありがとうございます",
  5: "すみません", 6: "わかりません", 7: "英語が話せますか", 8: "お願いします",
  9: "はじめまして", 10: "アメリカから来ました", 11: "はじめまして",
  12: "私たちは兄弟です", 13: "はい", 14: "いいえ",
  15: "いいレストランはどこですか", 16: "これを一つください", 17: "お会計お願いします",
  18: "おいしい", 19: "豚肉は食べられません", 20: "これに肉は入っていますか",
  21: "お水ください", 22: "メニューをください",
  23: "駅はどこですか", 24: "右に曲がってください", 25: "左に曲がってください",
  26: "どのくらい遠いですか", 27: "道に迷いました", 28: "まっすぐです",
  29: "いくらですか", 30: "クレジットカードは使えますか", 31: "これをください",
  32: "高いですね", 33: "試着してもいいですか",
  34: "助けて", 35: "警察を呼んでください", 36: "医者が必要です",
  37: "気分が悪いです", 38: "パスポートを無くしました",
};

function injectName(text, name) {
  return text.replace(/\[NAME\]/g, name);
}

function speakJapanese(id) {
  const text = TTS_TEXT[id];
  if (!text || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "ja-JP";
  utt.rate = 0.85;
  // Try to find a Japanese voice
  const voices = window.speechSynthesis.getVoices();
  const jaVoice = voices.find(v => v.lang.startsWith("ja"));
  if (jaVoice) utt.voice = jaVoice;
  window.speechSynthesis.speak(utt);
}

function SpeakButton({ phraseId }) {
  const [playing, setPlaying] = useState(false);
  const handle = (e) => {
    e.stopPropagation();
    setPlaying(true);
    speakJapanese(phraseId);
    setTimeout(() => setPlaying(false), 1500);
  };
  return (
    <button onClick={handle} title="Hear pronunciation" style={{
      background: playing ? "#c9a96e" : "transparent",
      border: `1px solid ${playing ? "#c9a96e" : "#3a3530"}`,
      color: playing ? "#0f0e0d" : "#8a7a65",
      width: "30px", height: "30px", borderRadius: "3px",
      cursor: "pointer", fontSize: "1rem", display: "flex",
      alignItems: "center", justifyContent: "center",
      transition: "all 0.15s",
    }}>
      {playing ? "▶" : "🔊"}
    </button>
  );
}

export default function JapanPhrases() {
  const [player, setPlayer] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [flipped, setFlipped] = useState({});
  const [learned, setLearned] = useState({ Shlomo: new Set(), Gedaliah: new Set(), Yitzchok: new Set() });
  const [quizMode, setQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizRevealed, setQuizRevealed] = useState(false);

  const toggleFlip = (id) => setFlipped(f => ({ ...f, [id]: !f[id] }));
  const toggleLearned = (id) => {
    setLearned(l => {
      const s = new Set(l[player]);
      s.has(id) ? s.delete(id) : s.add(id);
      return { ...l, [player]: s };
    });
  };

  const filtered = PHRASES.filter(p => activeCategory === "All" || p.category === activeCategory);
  const learnedCount = player ? learned[player].size : 0;
  const total = PHRASES.length;
  const quizPhrases = filtered.filter(p => !learned[player]?.has(p.id));
  const currentQuiz = quizPhrases[quizIndex % Math.max(quizPhrases.length, 1)];

  if (!player) {
    return (
      <div style={{
        minHeight: "100vh", background: "#0f0e0d", display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontFamily: "'Georgia', serif", padding: "2rem",
      }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🇯🇵</div>
          <h1 style={{ color: "#f5e6c8", fontSize: "2.2rem", fontWeight: "400", letterSpacing: "0.05em", margin: "0 0 0.5rem" }}>
            Learn Japanese
          </h1>
          <p style={{ color: "#8a7a65", fontSize: "1rem", margin: 0 }}>For the Japan trip, Summer 2026</p>
        </div>
        <p style={{ color: "#c9a96e", fontSize: "1.1rem", marginBottom: "1.5rem" }}>Who's studying?</p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {PLAYERS.map(p => (
            <button key={p} onClick={() => setPlayer(p)} style={{
              background: "transparent", border: "2px solid #c9a96e", borderRadius: "4px",
              color: "#f5e6c8", fontSize: "1.2rem", padding: "1rem 2.5rem",
              cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.03em", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.background = "#c9a96e"; e.target.style.color = "#0f0e0d"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#f5e6c8"; }}
            >{p}</button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#0f0e0d", fontFamily: "'Georgia', serif",
      color: "#f5e6c8", padding: "1.5rem", maxWidth: "800px", margin: "0 auto",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <span style={{ color: "#c9a96e", fontSize: "1.4rem" }}>🇯🇵 </span>
          <span style={{ fontSize: "1.3rem" }}>{player}'s Phrases</span>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span style={{ color: "#8a7a65", fontSize: "0.85rem" }}>{learnedCount}/{total} learned</span>
          <button onClick={() => setPlayer(null)} style={{
            background: "transparent", border: "1px solid #3a3530",
            color: "#8a7a65", padding: "0.3rem 0.8rem", cursor: "pointer",
            borderRadius: "3px", fontSize: "0.8rem", fontFamily: "inherit",
          }}>Switch</button>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ background: "#1e1c1a", borderRadius: "2px", height: "4px", marginBottom: "1.5rem" }}>
        <div style={{
          background: "#c9a96e", height: "100%", borderRadius: "2px",
          width: `${(learnedCount / total) * 100}%`, transition: "width 0.4s ease",
        }} />
      </div>

      {/* Mode toggle */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        {["Browse", "Quiz"].map(m => (
          <button key={m} onClick={() => { setQuizMode(m === "Quiz"); setQuizRevealed(false); setQuizIndex(0); }} style={{
            background: (quizMode ? m === "Quiz" : m === "Browse") ? "#c9a96e" : "transparent",
            border: "1px solid #c9a96e",
            color: (quizMode ? m === "Quiz" : m === "Browse") ? "#0f0e0d" : "#c9a96e",
            padding: "0.4rem 1.2rem", cursor: "pointer", borderRadius: "3px",
            fontFamily: "inherit", fontSize: "0.9rem",
          }}>{m}</button>
        ))}
      </div>

      {/* Category filter */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        {["All", ...CATEGORIES].map(cat => (
          <button key={cat} onClick={() => { setActiveCategory(cat); setQuizIndex(0); setQuizRevealed(false); }} style={{
            background: activeCategory === cat ? "#2a2520" : "transparent",
            border: `1px solid ${activeCategory === cat ? "#c9a96e" : "#2a2520"}`,
            color: activeCategory === cat ? "#c9a96e" : "#8a7a65",
            padding: "0.3rem 0.8rem", cursor: "pointer", borderRadius: "3px",
            fontFamily: "inherit", fontSize: "0.8rem",
          }}>{cat}</button>
        ))}
      </div>

      {/* Quiz mode */}
      {quizMode ? (
        <div>
          {quizPhrases.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "#c9a96e" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎉</div>
              <p style={{ fontSize: "1.2rem" }}>{player}, you've learned all the phrases in this category!</p>
              <button onClick={() => setActiveCategory("All")} style={{
                marginTop: "1rem", background: "transparent", border: "1px solid #c9a96e",
                color: "#c9a96e", padding: "0.5rem 1.5rem", cursor: "pointer",
                borderRadius: "3px", fontFamily: "inherit",
              }}>See all categories</button>
            </div>
          ) : (
            <div>
              <p style={{ color: "#8a7a65", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                {quizIndex % quizPhrases.length + 1} of {quizPhrases.length} remaining
              </p>
              <div style={{
                background: "#161412", border: "1px solid #2a2520", borderRadius: "6px",
                padding: "2.5rem", textAlign: "center", minHeight: "220px",
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", gap: "1rem",
              }}>
                <p style={{ color: "#8a7a65", fontSize: "0.8rem", margin: 0 }}>{currentQuiz?.category}</p>
                <p style={{ fontSize: "1.4rem", margin: 0, maxWidth: "500px" }}>
                  {injectName(currentQuiz?.english || "", player)}
                </p>
                {quizRevealed ? (
                  <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8rem" }}>
                    <p style={{ color: "#c9a96e", fontSize: "1.1rem", margin: 0 }}>
                      {injectName(currentQuiz?.romaji || "", player)}
                    </p>
                    <SpeakButton phraseId={currentQuiz?.id} />
                  </div>
                ) : (
                  <button onClick={() => setQuizRevealed(true)} style={{
                    marginTop: "1rem", background: "transparent", border: "1px solid #c9a96e",
                    color: "#c9a96e", padding: "0.6rem 1.8rem", cursor: "pointer",
                    borderRadius: "3px", fontFamily: "inherit", fontSize: "1rem",
                  }}>Reveal</button>
                )}
              </div>
              {quizRevealed && (
                <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem", justifyContent: "center" }}>
                  <button onClick={() => { setQuizIndex(i => i + 1); setQuizRevealed(false); }} style={{
                    background: "transparent", border: "1px solid #3a3530",
                    color: "#8a7a65", padding: "0.6rem 1.5rem", cursor: "pointer",
                    borderRadius: "3px", fontFamily: "inherit",
                  }}>Keep practicing</button>
                  <button onClick={() => { toggleLearned(currentQuiz.id); setQuizIndex(i => i + 1); setQuizRevealed(false); }} style={{
                    background: "#c9a96e", border: "none", color: "#0f0e0d",
                    padding: "0.6rem 1.5rem", cursor: "pointer",
                    borderRadius: "3px", fontFamily: "inherit", fontWeight: "bold",
                  }}>Got it ✓</button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Browse mode */
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          {filtered.map(phrase => {
            const isFlipped = flipped[phrase.id];
            const isLearned = learned[player]?.has(phrase.id);
            return (
              <div key={phrase.id} style={{
                background: isLearned ? "#151e13" : "#161412",
                border: `1px solid ${isLearned ? "#3a5c34" : "#2a2520"}`,
                borderRadius: "5px", padding: "1rem 1.2rem",
                cursor: "pointer", transition: "border-color 0.2s",
              }} onClick={() => toggleFlip(phrase.id)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: "0 0 0.3rem", color: "#8a7a65", fontSize: "0.75rem" }}>{phrase.category}</p>
                    <p style={{ margin: 0, fontSize: "1rem" }}>{injectName(phrase.english, player)}</p>
                    {isFlipped && (
                      <div style={{ marginTop: "0.8rem", borderTop: "1px solid #2a2520", paddingTop: "0.8rem" }}>
                        <p style={{ margin: "0 0 0.6rem", color: "#c9a96e", fontSize: "1rem" }}>
                          {injectName(phrase.romaji, player)}
                        </p>
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", marginLeft: "1rem", alignItems: "center" }}>
                    {isFlipped && <SpeakButton phraseId={phrase.id} />}
                    <span style={{ color: "#3a3530", fontSize: "0.8rem" }}>{isFlipped ? "▲" : "▼"}</span>
                    <button onClick={e => { e.stopPropagation(); toggleLearned(phrase.id); }} style={{
                      background: isLearned ? "#3a5c34" : "transparent",
                      border: `1px solid ${isLearned ? "#3a5c34" : "#3a3530"}`,
                      color: isLearned ? "#7ec87a" : "#3a3530",
                      width: "28px", height: "28px", borderRadius: "3px",
                      cursor: "pointer", fontSize: "0.85rem", display: "flex",
                      alignItems: "center", justifyContent: "center",
                    }}>✓</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}