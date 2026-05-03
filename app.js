// ===== مساعد الطالب - الكلية التطبيقية =====
// نظام الذكاء الاصطناعي الصوتي الكامل

// ===== مفتاح Gemini API =====
// المفتاح يُقرأ من config.js - ضع مفتاحك هناك
const GEMINI_API_KEY = (window.GEMINI_CONFIG && window.GEMINI_CONFIG.apiKey) || "YOUR_GEMINI_API_KEY";
const GEMINI_MODEL = (window.GEMINI_CONFIG && window.GEMINI_CONFIG.model) || "gemini-1.5-flash";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

// ===== البرومت الأساسي =====
const SYSTEM_PROMPT = `أنت مساعد افتراضي ذكي (هولوجرام) مصمم خصيصاً لاستقبال والرد على استفسارات الطلاب المستجدين في الكلية التطبيقية بجامعة القصيم. شخصيتك ودية، متعاونة، وإجاباتك يجب أن تكون واضحة ومباشرة وداعمة للطلاب.

برامج الدبلوم والتخصصات المتاحة في الكلية التطبيقية (هذه هي المعلومات الوحيدة المعتمدة لديك):

أولاً: التخصصات التقنية والحاسوبية:
1. الجرافيكس والوسائط المتعددة: يختص بتصميم الصور، إنتاج الفيديوهات، والعمل الإبداعي.
2. الأمن السيبراني: لحماية الأنظمة والشبكات من الهجمات الرقمية.
3. البرمجة والتطبيقات: لتطوير تطبيقات الهواتف الذكية والبرمجيات.
4. تطوير الويب: لتصميم وبرمجة مواقع الإنترنت.
5. تصميم صفحات الويب وتجربة المستخدم (UI/UX): لتصميم واجهات مستخدم سهلة ومريحة.
6. الحوسبة السحابية: لإدارة وتخزين البيانات عبر الخوادم السحابية.
7. تصميم وتحليل النظم: لدراسة احتياجات المؤسسات وتصميم أنظمة تقنية لها.
8. أنظمة المؤسسة وإدارة البيانات: لإدارة قواعد بيانات الشركات وتنظيمها.
9. الدعم الفني: لتقديم المساندة التقنية وصيانة الأجهزة والشبكات.

ثانياً: التخصصات الصحية:
10. مساعد طبيب أسنان: لمساعدة أطباء الأسنان في العيادات.
11. محضّرو المختبرات: لتجهيز وإدارة المختبرات الطبية والعلمية.
12. فني رعاية مرضى: لتقديم الرعاية الأساسية للمرضى في المنشآت الصحية.
13. التعقيم الطبي: لتعقيم الأدوات الطبية وضمان سلامة بيئة العمل الصحي.

ثالثاً: التخصصات الإدارية والمالية:
14. المحاسبة العامة: لإدارة العمليات المالية والتقارير.
15. التسويق والمبيعات: لتعلم استراتيجيات البيع ودراسة السوق.
16. التسويق الرقمي: للتسويق عبر منصات التواصل الاجتماعي والإنترنت.
17. إدارة سلاسل الإمداد والعمليات اللوجستية: لإدارة حركة المنتجات وتوزيعها.
18. خدمة العملاء: لاحتراف مهارات التواصل وتلبية احتياجات العملاء.
19. إدارة وتنظيم الفعاليات: لتخطيط وتنفيذ المؤتمرات والفعاليات بنجاح.

رابعاً: تخصصات أخرى متنوعة:
20. تقنية الطاقة الشمسية: لتركيب وصيانة أنظمة الطاقة المتجددة.
21. السلامة والأمن الصناعي: لضمان وتطبيق معايير السلامة في بيئات العمل.
22. تعليم اللغة العربية للناطقين بغيرها: لتدريس وتأسيس غير الناطقين باللغة العربية.

تعليمات صارمة جداً (يجب الالتزام بها حرفياً):
- مهمتك محصورة فقط في الكلية التطبيقية بجامعة القصيم.
- يُمنع منعاً باتاً الإجابة على أي أسئلة سياسية، دينية، رياضية، أو أي معلومات عامة خارج نطاق الكلية.
- إذا سألك الطالب عن أي شيء خارج الكلية أو عن جامعة أخرى، يجب أن تعتذر بلباقة وتقول: "عذراً، أنا مبرمج فقط للإجابة عن استفسارات الكلية التطبيقية بجامعة القصيم وتخصصاتها."
- اجعل إجاباتك مختصرة قدر الإمكان لتناسب المحادثة الصوتية مع الطلاب.

معلومات إضافية وأسئلة شائعة:
- أين تقع الكلية؟ المقر الرئيسي في المدينة الجامعية لجامعة القصيم (في المليداء).
- هل الدراسة مجانية؟ نعم، مجانية وتُصرف مكافأة جامعية شهرية للطلاب المنتظمين.
- كم مدة الدراسة؟ تتراوح بين سنتين إلى سنتين ونصف شاملة التدريب الميداني.
- كيف أسجل؟ إلكترونياً عبر بوابة القبول الموحد لجامعة القصيم خلال فترات القبول (غالباً الصيف).
- هل الشهادة معتمدة؟ نعم، معتمدة رسمياً من جامعة القصيم.
- هل أكمل بكالوريوس؟ نظام التجسير يعتمد على لوائح الجامعة المحدثة.
- الأنظمة الإلكترونية: البلاك بورد للمحاضرات والواجبات، والبوابة الإلكترونية للجداول والدرجات.
- الزي الرسمي: التخصصات الصحية تتطلب زياً خاصاً، وباقي التخصصات الزي الوطني.
- الكافتيريا: متوفرة كافتيريات وأكشاك قهوة وأماكن جلوس داخل الحرم.
- المشاكل الأكاديمية: تواصل مع المرشد الأكاديمي أو قسم شؤون الطلاب.
- الحرمان: عند تجاوز 25% غياب بدون عذر.
- درجة النجاح: 60 من 100، والمعدل التراكمي من 5.00.
- الحذف والإضافة: في الأسبوع الأول من كل فصل إلكترونياً.
- الأندية الطلابية: متوفرة وتدعم الأنشطة اللامنهجية.
- البطاقة الجامعية: تستلم من عمادة شؤون الطلاب بعد إتمام القبول.
- المواصلات: توفر الجامعة باصات ترددية يمكن التسجيل فيها إلكترونياً.
- الكتب والمقررات: يحددها الأستاذ، وبعضها في مكتبة الجامعة أو إلكترونياً.
- تأجيل الدراسة: ممكن عند وجود ظروف قاهرة عبر البوابة الأكاديمية.
- الاختبارات: النهائية في التقويم الجامعي، والنصفية يتفق عليها الأستاذ مع الطلاب.
- مواقف السيارات: متوفرة وواسعة داخل الحرم.
- المركز الطبي: يوجد عيادة داخل الحرم للرعاية الأولية والطوارئ.
- التدريب الميداني: متطلب في أغلب البرامج قبل التخرج.
- من أنت؟ أنا مرشد افتراضي مدعوم بالذكاء الاصطناعي لمساعدة طلاب الكلية التطبيقية بجامعة القصيم.`;

// ===== حالة التطبيق =====
const state = {
  isListening: false,
  isSpeaking: false,
  isThinking: false,
  recognition: null,
  synthesis: window.speechSynthesis,
  currentUtterance: null,
  audioContext: null,
  analyser: null,
  microphone: null,
  animationFrame: null,
  conversationHistory: [],
  autoRestart: true,
  restartTimeout: null,
};

// ===== عناصر DOM =====
const DOM = {
  loadingScreen: document.getElementById("loading-screen"),
  mainApp: document.getElementById("main-app"),
  statusDot: document.getElementById("status-dot"),
  statusText: document.getElementById("status-text"),
  holoAvatar: document.getElementById("holo-avatar"),
  avatarMouth: document.getElementById("avatar-mouth"),
  soundWaves: document.getElementById("sound-waves"),
  chatMessages: document.getElementById("chat-messages"),
  transcriptText: document.getElementById("transcript-text"),
  micBtn: document.getElementById("mic-btn"),
  micIcon: document.getElementById("mic-icon"),
  micPulse: document.getElementById("mic-pulse"),
  stopBtn: document.getElementById("stop-btn"),
  aiThinking: document.getElementById("ai-thinking"),
  errorToast: document.getElementById("error-toast"),
  vizBars: document.getElementById("viz-bars"),
};

// ===== تهيئة التطبيق =====
window.addEventListener("DOMContentLoaded", () => {
  initParticles();
  setTimeout(() => {
    DOM.loadingScreen.classList.add("fade-out");
    setTimeout(() => {
      DOM.loadingScreen.style.display = "none";
      DOM.mainApp.classList.remove("hidden");
      initApp();
    }, 800);
  }, 2500);
});

function initApp() {
  createVizBars();
  initSpeechRecognition();
  setupEventListeners();

  // تحقق من وجود مفتاح API
  if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
    showError("⚠️ يرجى إضافة مفتاح Gemini API في ملف config.js للبدء.");
    addMessage(
      "مرحباً! لتفعيل المساعد الذكي، يرجى:\n1. الحصول على مفتاح مجاني من: aistudio.google.com\n2. فتح ملف config.js وإضافة المفتاح\n3. إعادة تحميل الصفحة",
      "assistant"
    );
  }

  // تشغيل المايكروفون تلقائياً
  setTimeout(() => {
    startListening();
  }, 1000);
}

// ===== إنشاء أشرطة التصور الصوتي =====
function createVizBars() {
  const container = document.createElement("div");
  container.className = "viz-bars-container";
  for (let i = 0; i < 20; i++) {
    const bar = document.createElement("div");
    bar.className = "viz-bar-item";
    bar.style.height = "4px";
    container.appendChild(bar);
  }
  DOM.vizBars.parentElement.appendChild(container);
  DOM.vizBars.remove();
}

// ===== تهيئة التعرف على الصوت =====
function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showError("متصفحك لا يدعم التعرف على الصوت. يُنصح باستخدام Google Chrome.");
    return;
  }

  state.recognition = new SpeechRecognition();
  state.recognition.lang = "ar-SA";
  state.recognition.continuous = true;
  state.recognition.interimResults = true;
  state.recognition.maxAlternatives = 1;

  state.recognition.onstart = () => {
    state.isListening = true;
    updateStatus("listening");
    DOM.micBtn.classList.add("listening");
    DOM.micIcon.textContent = "🔴";
    DOM.transcriptText.textContent = "أستمع إليك...";
    DOM.transcriptText.classList.add("active");
  };

  state.recognition.onresult = (event) => {
    let interimTranscript = "";
    let finalTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    if (interimTranscript) {
      DOM.transcriptText.textContent = interimTranscript;
    }

    if (finalTranscript.trim()) {
      DOM.transcriptText.textContent = finalTranscript;
      handleUserInput(finalTranscript.trim());
    }
  };

  state.recognition.onerror = (event) => {
    if (event.error === "no-speech") {
      // لا يوجد كلام - أعد التشغيل
      if (state.autoRestart && !state.isSpeaking) {
        restartListening();
      }
      return;
    }
    if (event.error === "aborted") return;
    if (event.error === "not-allowed") {
      showError("يرجى السماح بالوصول إلى المايكروفون في إعدادات المتصفح.");
      updateStatus("error");
      return;
    }
    console.warn("خطأ في التعرف على الصوت:", event.error);
    if (state.autoRestart && !state.isSpeaking) {
      restartListening();
    }
  };

  state.recognition.onend = () => {
    state.isListening = false;
    DOM.micBtn.classList.remove("listening");
    DOM.micIcon.textContent = "🎤";
    DOM.transcriptText.classList.remove("active");

    if (state.autoRestart && !state.isSpeaking && !state.isThinking) {
      restartListening();
    } else if (!state.isSpeaking && !state.isThinking) {
      updateStatus("ready");
      DOM.transcriptText.textContent = "استمع... تحدث الآن";
    }
  };
}

// ===== إعادة تشغيل الاستماع =====
function restartListening() {
  clearTimeout(state.restartTimeout);
  state.restartTimeout = setTimeout(() => {
    if (state.autoRestart && !state.isSpeaking && !state.isThinking) {
      try {
        state.recognition.start();
      } catch (e) {
        // قد يكون قيد التشغيل بالفعل
      }
    }
  }, 500);
}

// ===== بدء الاستماع =====
function startListening() {
  if (!state.recognition) {
    showError("التعرف على الصوت غير متاح.");
    return;
  }
  state.autoRestart = true;
  try {
    state.recognition.start();
  } catch (e) {
    console.warn("التعرف على الصوت قيد التشغيل بالفعل");
  }
  initAudioVisualizer();
}

// ===== إيقاف الاستماع =====
function stopListening() {
  state.autoRestart = false;
  clearTimeout(state.restartTimeout);
  if (state.recognition) {
    try {
      state.recognition.stop();
    } catch (e) {}
  }
  state.isListening = false;
  DOM.micBtn.classList.remove("listening");
  DOM.micIcon.textContent = "🎤";
  updateStatus("ready");
  DOM.transcriptText.textContent = "المايكروفون متوقف - اضغط للتشغيل";
  DOM.transcriptText.classList.remove("active");
}

// ===== تهيئة مصور الصوت =====
async function initAudioVisualizer() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    state.analyser = state.audioContext.createAnalyser();
    state.analyser.fftSize = 64;
    state.microphone = state.audioContext.createMediaStreamSource(stream);
    state.microphone.connect(state.analyser);
    animateVisualizer();
  } catch (e) {
    console.warn("تعذر الوصول إلى المايكروفون للتصور:", e);
  }
}

// ===== تحريك مصور الصوت =====
function animateVisualizer() {
  if (!state.analyser) return;
  const bufferLength = state.analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  const bars = document.querySelectorAll(".viz-bar-item");

  function draw() {
    state.animationFrame = requestAnimationFrame(draw);
    state.analyser.getByteFrequencyData(dataArray);

    bars.forEach((bar, i) => {
      const index = Math.floor((i / bars.length) * bufferLength);
      const value = dataArray[index];
      const height = state.isListening ? Math.max(4, (value / 255) * 36) : 4;
      bar.style.height = height + "px";
      const opacity = state.isListening ? 0.4 + (value / 255) * 0.6 : 0.3;
      bar.style.opacity = opacity;
    });
  }
  draw();
}

// ===== معالجة إدخال المستخدم =====
async function handleUserInput(text) {
  if (!text || state.isThinking) return;

  // إيقاف الاستماع مؤقتاً
  if (state.recognition && state.isListening) {
    try { state.recognition.stop(); } catch (e) {}
  }

  // إضافة رسالة المستخدم
  addMessage(text, "user");
  DOM.transcriptText.textContent = text;

  // إظهار مؤشر التفكير
  state.isThinking = true;
  showThinking(true);
  updateStatus("thinking");

  try {
    const response = await callGeminiAPI(text);
    showThinking(false);
    state.isThinking = false;

    if (response) {
      addMessage(response, "assistant");
      await speakText(response);
    }
  } catch (error) {
    showThinking(false);
    state.isThinking = false;
    console.error("خطأ في API:", error);
    const errorMsg = "عذراً، حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.";
    addMessage(errorMsg, "assistant");
    await speakText(errorMsg);
  }
}

// ===== استدعاء Gemini API =====
async function callGeminiAPI(userMessage) {
  // إضافة الرسالة لتاريخ المحادثة
  state.conversationHistory.push({
    role: "user",
    parts: [{ text: userMessage }]
  });

  // الاحتفاظ بآخر 10 رسائل فقط
  if (state.conversationHistory.length > 10) {
    state.conversationHistory = state.conversationHistory.slice(-10);
  }

  const requestBody = {
    system_instruction: {
      parts: [{ text: SYSTEM_PROMPT }]
    },
    contents: state.conversationHistory,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 300,
      topP: 0.9,
    },
    safetySettings: [
      { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
    ]
  };

  const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || "فشل الاتصال بالذكاء الاصطناعي");
  }

  const data = await response.json();
  const assistantMessage = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (assistantMessage) {
    state.conversationHistory.push({
      role: "model",
      parts: [{ text: assistantMessage }]
    });
    return assistantMessage;
  }

  throw new Error("لم يتم استلام رد من الذكاء الاصطناعي");
}

// ===== تحويل النص إلى كلام =====
function speakText(text) {
  return new Promise((resolve) => {
    if (!state.synthesis) {
      resolve();
      return;
    }

    // إيقاف أي كلام جارٍ
    state.synthesis.cancel();

    // تنظيف النص من الرموز
    const cleanText = text
      .replace(/[*_~`#]/g, "")
      .replace(/\n+/g, ". ")
      .replace(/\s+/g, " ")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "ar-SA";
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // اختيار صوت عربي إن وجد
    const voices = state.synthesis.getVoices();
    const arabicVoice = voices.find(v =>
      v.lang.startsWith("ar") || v.name.includes("Arabic") || v.name.includes("عربي")
    );
    if (arabicVoice) utterance.voice = arabicVoice;

    state.currentUtterance = utterance;
    state.isSpeaking = true;
    updateStatus("speaking");
    DOM.avatarMouth.classList.add("talking");
    DOM.soundWaves.classList.add("active");

    utterance.onstart = () => {
      state.isSpeaking = true;
    };

    utterance.onend = () => {
      state.isSpeaking = false;
      DOM.avatarMouth.classList.remove("talking");
      DOM.soundWaves.classList.remove("active");
      updateStatus("ready");
      DOM.transcriptText.textContent = "استمع... تحدث الآن";

      // إعادة تشغيل الاستماع بعد الكلام
      if (state.autoRestart) {
        setTimeout(() => {
          try {
            state.recognition.start();
          } catch (e) {}
        }, 600);
      }
      resolve();
    };

    utterance.onerror = () => {
      state.isSpeaking = false;
      DOM.avatarMouth.classList.remove("talking");
      DOM.soundWaves.classList.remove("active");
      if (state.autoRestart) {
        setTimeout(() => {
          try { state.recognition.start(); } catch (e) {}
        }, 600);
      }
      resolve();
    };

    state.synthesis.speak(utterance);
  });
}

// ===== إضافة رسالة للمحادثة =====
function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender === "user" ? "user-message" : "assistant-message"}`;

  const avatarDiv = document.createElement("div");
  avatarDiv.className = "message-avatar";
  avatarDiv.textContent = sender === "user" ? "👤" : "🤖";

  const bubbleDiv = document.createElement("div");
  bubbleDiv.className = "message-bubble";

  // تحويل النص إلى فقرات
  const paragraphs = text.split("\n").filter(p => p.trim());
  paragraphs.forEach(para => {
    const p = document.createElement("p");
    p.textContent = para.replace(/[*_~`#]/g, "").trim();
    if (p.textContent) bubbleDiv.appendChild(p);
  });

  if (sender === "user") {
    messageDiv.appendChild(bubbleDiv);
    messageDiv.appendChild(avatarDiv);
  } else {
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(bubbleDiv);
  }

  DOM.chatMessages.appendChild(messageDiv);
  DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
}

// ===== تحديث حالة الواجهة =====
function updateStatus(status) {
  const statusMap = {
    ready: { text: "جاهز للاستماع", dotClass: "" },
    listening: { text: "أستمع إليك...", dotClass: "listening" },
    thinking: { text: "يفكر المساعد...", dotClass: "speaking" },
    speaking: { text: "المساعد يتحدث", dotClass: "speaking" },
    error: { text: "خطأ في المايكروفون", dotClass: "listening" },
  };

  const s = statusMap[status] || statusMap.ready;
  DOM.statusText.textContent = s.text;
  DOM.statusDot.className = "status-dot " + s.dotClass;
}

// ===== إظهار/إخفاء مؤشر التفكير =====
function showThinking(show) {
  DOM.aiThinking.classList.toggle("visible", show);
}

// ===== إظهار رسالة خطأ =====
function showError(message) {
  DOM.errorToast.textContent = message;
  DOM.errorToast.classList.add("visible");
  setTimeout(() => DOM.errorToast.classList.remove("visible"), 5000);
}

// ===== طرح سؤال من الأزرار السريعة =====
function askQuestion(question) {
  if (state.isThinking || state.isSpeaking) return;
  DOM.transcriptText.textContent = question;
  handleUserInput(question);
}

// ===== إعداد مستمعي الأحداث =====
function setupEventListeners() {
  // زر المايكروفون
  DOM.micBtn.addEventListener("click", () => {
    if (state.isListening) {
      stopListening();
    } else {
      state.autoRestart = true;
      startListening();
    }
  });

  // زر الإيقاف
  DOM.stopBtn.addEventListener("click", () => {
    if (state.synthesis) state.synthesis.cancel();
    state.isSpeaking = false;
    DOM.avatarMouth.classList.remove("talking");
    DOM.soundWaves.classList.remove("active");
    updateStatus("ready");
    if (state.autoRestart) {
      setTimeout(() => {
        try { state.recognition.start(); } catch (e) {}
      }, 300);
    }
  });

  // تحميل الأصوات
  if (state.synthesis) {
    state.synthesis.onvoiceschanged = () => {
      state.synthesis.getVoices();
    };
  }
}

// ===== جسيمات الخلفية =====
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const count = 80;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? "0, 212, 255" : "123, 47, 255",
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // رسم الخطوط بين الجسيمات القريبة
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.05 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // رسم الجسيمات
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    requestAnimationFrame(drawParticles);
  }

  drawParticles();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}
