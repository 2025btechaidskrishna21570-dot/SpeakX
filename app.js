const vocabulary = [
  { id: 'help', word: 'Help', pronunciation: '/help/', meaning: 'madad karna', example: 'Can you help me, please?' },
  { id: 'understand', word: 'Understand', pronunciation: '/ˌʌndərˈstænd/', meaning: 'samajhna', example: 'I understand the question.' },
  { id: 'practice', word: 'Practice', pronunciation: '/ˈpræktɪs/', meaning: 'abhyas karna', example: 'I practice English every day.' },
  { id: 'ready', word: 'Ready', pronunciation: '/ˈredi/', meaning: 'taiyaar', example: 'I am ready to go.' },
  { id: 'usually', word: 'Usually', pronunciation: '/ˈjuːʒuəli/', meaning: 'aam taur par', example: 'I usually drink tea in the morning.' },
  { id: 'together', word: 'Together', pronunciation: '/təˈɡeðər/', meaning: 'saath mein', example: 'Let us learn together.' },
  { id: 'ask', word: 'Ask', pronunciation: '/æsk/', meaning: 'poochhna', example: 'May I ask you a question?' },
  { id: 'answer', word: 'Answer', pronunciation: '/ˈænsər/', meaning: 'jawab dena', example: 'Please answer the phone.' },
  { id: 'arrive', word: 'Arrive', pronunciation: '/əˈraɪv/', meaning: 'pahunchna', example: 'We arrive at work at nine.' },
  { id: 'borrow', word: 'Borrow', pronunciation: '/ˈbɑːroʊ/', meaning: 'udhaar lena', example: 'Can I borrow your pen?' },
  { id: 'buy', word: 'Buy', pronunciation: '/baɪ/', meaning: 'khareedna', example: 'I need to buy some milk.' },
  { id: 'call', word: 'Call', pronunciation: '/kɔːl/', meaning: 'phone karna', example: 'I will call you tonight.' },
  { id: 'carry', word: 'Carry', pronunciation: '/ˈkæri/', meaning: 'le jaana', example: 'Please carry this bag.' },
  { id: 'change', word: 'Change', pronunciation: '/tʃeɪndʒ/', meaning: 'badalna', example: 'I want to change my seat.' },
  { id: 'choose', word: 'Choose', pronunciation: '/tʃuːz/', meaning: 'chunna', example: 'You can choose any book.' },
  { id: 'clean', word: 'Clean', pronunciation: '/kliːn/', meaning: 'saaf karna', example: 'I clean my room every Sunday.' },
  { id: 'close', word: 'Close', pronunciation: '/kloʊz/', meaning: 'band karna', example: 'Please close the door.' },
  { id: 'cook', word: 'Cook', pronunciation: '/kʊk/', meaning: 'khana banana', example: 'I cook dinner at home.' },
  { id: 'cost', word: 'Cost', pronunciation: '/kɔːst/', meaning: 'keemat hona', example: 'How much does this cost?' },
  { id: 'decide', word: 'Decide', pronunciation: '/dɪˈsaɪd/', meaning: 'faisla karna', example: 'We can decide tomorrow.' },
  { id: 'describe', word: 'Describe', pronunciation: '/dɪˈskraɪb/', meaning: 'bayan karna', example: 'Can you describe the place?' },
  { id: 'easy', word: 'Easy', pronunciation: '/ˈiːzi/', meaning: 'aasaan', example: 'This lesson is easy to understand.' },
  { id: 'enough', word: 'Enough', pronunciation: '/ɪˈnʌf/', meaning: 'kaafi', example: 'We have enough time.' },
  { id: 'enjoy', word: 'Enjoy', pronunciation: '/ɪnˈdʒɔɪ/', meaning: 'maza lena', example: 'I enjoy listening to music.' },
  { id: 'forget', word: 'Forget', pronunciation: '/fərˈɡet/', meaning: 'bhool jaana', example: 'Do not forget your keys.' },
  { id: 'happen', word: 'Happen', pronunciation: '/ˈhæpən/', meaning: 'hona', example: 'What happened yesterday?' },
  { id: 'invite', word: 'Invite', pronunciation: '/ɪnˈvaɪt/', meaning: 'bulaana', example: 'I will invite my friends.' },
  { id: 'leave', word: 'Leave', pronunciation: '/liːv/', meaning: 'nikalna', example: 'We leave home at eight.' },
  { id: 'need', word: 'Need', pronunciation: '/niːd/', meaning: 'zaroorat hona', example: 'I need a little more time.' },
  { id: 'offer', word: 'Offer', pronunciation: '/ˈɔːfər/', meaning: 'pesh karna', example: 'They offer tea to every guest.' },
  { id: 'order', word: 'Order', pronunciation: '/ˈɔːrdər/', meaning: 'mangaana', example: 'I would like to order lunch.' },
  { id: 'pay', word: 'Pay', pronunciation: '/peɪ/', meaning: 'paise dena', example: 'Can I pay by card?' },
  { id: 'plan', word: 'Plan', pronunciation: '/plæn/', meaning: 'yojana banana', example: 'Let us plan our trip.' },
  { id: 'return', word: 'Return', pronunciation: '/rɪˈtɜːrn/', meaning: 'lautna', example: 'I return home by six.' },
  { id: 'share', word: 'Share', pronunciation: '/ʃer/', meaning: 'baantna', example: 'We share our lunch.' },
  { id: 'spend', word: 'Spend', pronunciation: '/spend/', meaning: 'bitaana (samay/paise)', example: 'I spend time with my family.' },
  { id: 'start', word: 'Start', pronunciation: '/stɑːrt/', meaning: 'shuru karna', example: 'The class starts at ten.' },
  { id: 'travel', word: 'Travel', pronunciation: '/ˈtrævəl/', meaning: 'safar karna', example: 'I travel by bus to work.' },
  { id: 'wait', word: 'Wait', pronunciation: '/weɪt/', meaning: 'intezaar karna', example: 'Please wait for me here.' },
  { id: 'wash', word: 'Wash', pronunciation: '/wɑːʃ/', meaning: 'dhona', example: 'I wash my hands before lunch.' },
  { id: 'work', word: 'Work', pronunciation: '/wɜːrk/', meaning: 'kaam karna', example: 'I work in a small office.' },
  { id: 'worry', word: 'Worry', pronunciation: '/ˈwɜːri/', meaning: 'chinta karna', example: 'Do not worry; I can help.' }
];

const conversations = [
  { prompt: 'Hi! What is your name?', translation: 'Hi! Aapka naam kya hai?', audio: 'Hi! What is your name?', options: [
    { text: 'My name is Neha.', meaning: 'Mera naam Neha hai.', correct: true },
    { text: 'I am fine, thank you.', meaning: 'Main theek hoon, shukriya.', correct: false },
    { text: 'It is five o’clock.', meaning: 'Paanch baje hain.', correct: false }
  ] },
  { prompt: 'Nice to meet you, Neha! How are you?', translation: 'Aapse milkar achha laga, Neha! Aap kaisi hain?', audio: 'Nice to meet you, Neha! How are you?', options: [
    { text: 'I am fine, thank you. And you?', meaning: 'Main theek hoon, shukriya. Aur aap?', correct: true },
    { text: 'My name is Neha.', meaning: 'Mera naam Neha hai.', correct: false },
    { text: 'I would like some tea.', meaning: 'Mujhe chai chahiye.', correct: false }
  ] },
  { prompt: 'What do you like to do in your free time?', translation: 'Aap khaali samay mein kya karna pasand karti hain?', audio: 'What do you like to do in your free time?', options: [
    { text: 'I like reading books.', meaning: 'Mujhe kitaabein padhna pasand hai.', correct: true },
    { text: 'I am twenty minutes late.', meaning: 'Mujhe bees minute der ho gayi.', correct: false },
    { text: 'The station is on the left.', meaning: 'Station baayen taraf hai.', correct: false }
  ] }
];

const STORAGE_KEY = 'bolchaal-english-progress-v1';
const WORDS_PER_DAY = 6;
const defaultProgress = { learnedWords: [], completed: [], completedWords: [], activityDates: [], revisionSeen: [], dailyStartDate: '' };
let progress = loadProgress();
let activeConversation = 0;
let conversationAnswered = false;
let toastTimer;

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return { ...defaultProgress, learnedWords: [], completed: [], completedWords: [], activityDates: [], revisionSeen: [], dailyStartDate: getLocalDateKey() };
    return {
      learnedWords: Array.isArray(saved.learnedWords) ? saved.learnedWords.filter(id => vocabulary.some(item => item.id === id)) : [],
      completed: Array.isArray(saved.completed) ? saved.completed.filter(item => typeof item === 'string') : [],
      completedWords: Array.isArray(saved.completedWords) ? saved.completedWords.filter(id => vocabulary.some(item => item.id === id)) : [],
      activityDates: Array.isArray(saved.activityDates) ? saved.activityDates.filter(item => typeof item === 'string') : [],
      revisionSeen: Array.isArray(saved.revisionSeen) ? saved.revisionSeen.filter(id => vocabulary.some(item => item.id === id)) : [],
      dailyStartDate: isDateKey(saved.dailyStartDate) ? saved.dailyStartDate : getLocalDateKey()
    };
  } catch (error) {
    console.error('Saved progress could not be read.', error);
    return { ...defaultProgress };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Progress could not be saved.', error);
    showToast('Progress save nahi ho paaya. Browser storage check karein.');
  }
  renderProgress();
}

function recordActivity() {
  const today = getLocalDateKey();
  if (!progress.activityDates.includes(today)) progress.activityDates.push(today);
}

function markComplete(id) {
  if (!progress.completed.includes(id)) progress.completed.push(id);
  recordActivity();
  saveProgress();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2500);
}

function navigate(section) {
  const target = document.getElementById(`${section}-section`);
  if (!target) return;
  document.querySelectorAll('.page-section').forEach(item => item.classList.toggle('active', item === target));
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.section === section));
  if (section === 'revision') renderRevision();
  if (section === 'vocabulary') renderVocabulary();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderProgress() {
  document.getElementById('stat-words').textContent = progress.learnedWords.length;
  document.getElementById('stat-lessons').textContent = progress.completed.length;
  document.getElementById('stat-streak').textContent = progress.activityDates.length;
  document.getElementById('revision-count').textContent = progress.learnedWords.length;
  document.getElementById('vocab-progress').textContent = `${progress.learnedWords.length} words saved · ${progress.completedWords.length} practices complete`;
}

function speak(text, statusElement) {
  if (!('speechSynthesis' in window)) {
    if (statusElement) statusElement.textContent = 'Is browser mein audio playback supported nahi hai.';
    showToast('Is browser mein text-to-speech available nahi hai.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.88;
  if (statusElement) {
    statusElement.textContent = 'Audio chal raha hai…';
    utterance.onend = () => { statusElement.textContent = 'Dobara sunne ke liye play dabayein.'; };
    utterance.onerror = () => { statusElement.textContent = 'Audio nahi chal paaya. Dobara try karein.'; };
  }
  window.speechSynthesis.speak(utterance);
}

function renderVocabulary() {
  const container = document.getElementById('vocabulary-list');
  const today = getLocalDateKey();
  const start = Date.parse(`${progress.dailyStartDate}T00:00:00Z`);
  const current = Date.parse(`${today}T00:00:00Z`);
  const dayIndex = Math.max(0, Math.floor((current - start) / 86400000));
  const totalDays = Math.ceil(vocabulary.length / WORDS_PER_DAY);
  const todaysWords = vocabulary.slice(dayIndex * WORDS_PER_DAY, (dayIndex + 1) * WORDS_PER_DAY);
  document.getElementById('daily-date').textContent = new Intl.DateTimeFormat('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  document.getElementById('daily-progress').textContent = dayIndex >= totalDays
    ? 'Aapne saare daily words dekh liye'
    : `Day ${dayIndex + 1} of ${totalDays} · ${todaysWords.filter(item => progress.completedWords.includes(item.id)).length}/${todaysWords.length} practice complete`;

  if (!todaysWords.length) {
    container.innerHTML = `<div class="revision-empty"><span>✦</span><h2>Aapne saare daily words seekh liye!</h2><p>Is word list mein koi naya word baaki nahi hai, isliye purane words repeat nahi honge. Apne saved words ko revision mein dobara dekhein.</p><button class="button button-primary" data-go="revision" type="button" style="margin-top:16px">Revision kholein →</button></div>`;
    return;
  }
  container.innerHTML = todaysWords.map((item, index) => {
    const learned = progress.learnedWords.includes(item.id);
    const practiced = progress.completedWords.includes(item.id);
    return `<article class="vocab-card">
      <span class="vocab-day-number">${String(index + 1).padStart(2, '0')}</span>
      <div class="vocab-word"><strong>${item.word}</strong><small>${item.pronunciation}</small></div>
      <div class="vocab-meaning">${item.meaning}</div><div class="vocab-example">${item.example}</div>
      <div class="vocab-actions"><button type="button" data-speak="${item.word}. ${item.example}" aria-label="${item.word} pronunciation sunein">♫ Pronunciation</button>
      <button type="button" class="${learned ? 'saved' : ''}" data-word="${item.id}">${learned ? '✓ Saved' : '+ Save'}</button>
      <button type="button" class="${practiced ? 'saved' : ''}" data-practice="${item.id}" ${practiced ? 'disabled' : ''}>${practiced ? '✓ Practiced' : 'Practice complete'}</button></div>
    </article>`;
  }).join('');
}

function completeWordPractice(id) {
  if (!vocabulary.some(item => item.id === id) || progress.completedWords.includes(id)) return;
  progress.completedWords.push(id);
  recordActivity();
  saveProgress();
  renderVocabulary();
  showToast('Word practice complete — shabash!');
}

function toggleLearnedWord(id) {
  const learned = progress.learnedWords.includes(id);
  progress.learnedWords = learned ? progress.learnedWords.filter(item => item !== id) : [...progress.learnedWords, id];
  if (learned) progress.revisionSeen = progress.revisionSeen.filter(item => item !== id);
  else recordActivity();
  saveProgress();
  renderVocabulary();
  if (!learned) showToast('Word revision list mein save ho gaya!');
}

function renderRevision() {
  const container = document.getElementById('revision-content');
  const words = vocabulary.filter(item => progress.learnedWords.includes(item.id));
  if (!words.length) {
    container.innerHTML = '<div class="revision-empty"><span>↻</span><h2>Abhi revision ke liye words nahi hain</h2><p>Vocabulary mein jaakar kuch useful words save karein. Woh yahan dobara practice ke liye milenge.</p><button class="button button-primary" data-go="vocabulary" type="button" style="margin-top:16px">Words dekhein →</button></div>';
    return;
  }
  container.innerHTML = `<div class="revision-list">${words.map(item => {
    const seen = progress.revisionSeen.includes(item.id);
    return `<article class="revision-item"><div><strong>${item.word}</strong><p>${seen ? `${item.meaning} · ${item.example}` : 'Meaning yaad karne ki koshish karein, phir check karein.'}</p></div>
      ${seen ? `<button type="button" data-speak="${item.word}. ${item.example}">♫ Suno</button>` : `<button type="button" data-recall="${item.id}">Meaning dekhein</button>`}</article>`;
  }).join('')}</div><button class="button button-outline" id="reset-revision" type="button" style="margin-top:14px">Revision answers phir se chhupayein</button>`;
}

function makeChoiceButtons(containerId, feedbackId, options, correctMessage, wrongMessage, completionId) {
  const container = document.getElementById(containerId);
  const feedback = document.getElementById(feedbackId);
  container.innerHTML = '';
  options.forEach(option => {
    const button = document.createElement('button');
    button.className = 'option-button';
    button.type = 'button';
    button.textContent = option.text;
    button.addEventListener('click', () => {
      container.querySelectorAll('button').forEach(item => { item.disabled = true; });
      button.classList.add(option.correct ? 'correct' : 'incorrect');
      feedback.textContent = option.correct ? correctMessage : wrongMessage;
      feedback.classList.toggle('error', !option.correct);
      if (option.correct && completionId) markComplete(completionId);
    });
    container.appendChild(button);
  });
}

function setupGrammar() {
  makeChoiceButtons('grammar-options', 'grammar-feedback', [
    { text: 'I am happy.', correct: true }, { text: 'I happy am.', correct: false }, { text: 'I is happy.', correct: false }
  ], 'Bilkul sahi! “I am” ke baad feeling aati hai.', 'Koi baat nahi. Sahi jawab: “I am happy.”', 'grammar-quiz');
}

function setupReading() {
  const container = document.getElementById('reading-options');
  const feedback = document.getElementById('reading-feedback');
  container.innerHTML = ['At six o’clock', 'At seven o’clock', 'At nine o’clock'].map(choice => `<button type="button" class="answer-button">${choice}</button>`).join('');
  container.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    const correct = button.textContent === 'At seven o’clock';
    container.querySelectorAll('button').forEach(item => { item.disabled = true; if (item.textContent === 'At seven o’clock') item.classList.add('correct'); });
    if (!correct) button.classList.add('incorrect');
    feedback.textContent = correct ? 'Sahi jawab! Riya saat baje uthti hai.' : 'Koi baat nahi — kahani mein Riya saat baje uthti hai.';
    feedback.classList.toggle('error', !correct);
    if (correct) markComplete('reading-quiz');
  }));
}

function setupListening() {
  makeChoiceButtons('listening-options', 'listening-feedback', [
    { text: 'A cup of tea', correct: true }, { text: 'A glass of water', correct: false }, { text: 'A cup of coffee', correct: false }
  ], 'Sahi suna! Unhe ek cup chai chahiye.', 'Koi baat nahi. Dobara sunne ke liye play dabayein.', 'listening-quiz');
}

function renderConversation() {
  const item = conversations[activeConversation];
  conversationAnswered = false;
  document.getElementById('conversation-prompt').textContent = item.prompt;
  document.getElementById('conversation-translation').textContent = item.translation;
  document.querySelector('.conversation-speak').dataset.speak = item.audio;
  const feedback = document.getElementById('conversation-feedback');
  feedback.textContent = '';
  feedback.classList.remove('error');
  document.getElementById('conversation-next').classList.add('hidden');
  const container = document.getElementById('conversation-options');
  container.innerHTML = item.options.map((option, index) => `<button type="button" class="conversation-option" data-choice="${index}">${option.text}<br><small style="color:#929a94">${option.meaning}</small></button>`).join('');
  container.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    if (conversationAnswered) return;
    conversationAnswered = true;
    const choice = item.options[Number(button.dataset.choice)];
    container.querySelectorAll('button').forEach((other, index) => { other.disabled = true; if (item.options[index].correct) other.classList.add('correct'); });
    if (!choice.correct) button.classList.add('incorrect');
    feedback.textContent = choice.correct ? 'Bahut badhiya! Yeh natural jawab hai.' : `Koi baat nahi. Aap keh sakte hain: “${item.options.find(option => option.correct).text}”`;
    feedback.classList.toggle('error', !choice.correct);
    if (choice.correct) markComplete(`conversation-${activeConversation}`);
    document.getElementById('conversation-next').classList.remove('hidden');
  }));
}

function setupSpeaking() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = document.getElementById('mic-button');
  const status = document.getElementById('speech-status');
  if (!SpeechRecognition) {
    button.addEventListener('click', () => {
      status.textContent = 'Mic speech recognition is browser mein supported nahi hai. “Pehle sunein” dabakar saath-saath bolne ki practice karein.';
      status.classList.add('error');
    });
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => { button.disabled = true; button.innerHTML = '<span>●</span> Sun raha hoon…'; status.textContent = 'Ab apna sentence boliye.'; status.classList.remove('error'); };
  recognition.onresult = event => {
    document.getElementById('speech-result').textContent = event.results[0][0].transcript;
    status.textContent = 'Shabash! Awaaz se practice complete hui.';
    markComplete('speaking-practice');
  };
  recognition.onerror = event => {
    status.textContent = event.error === 'not-allowed' ? 'Mic permission nahi mili. Browser settings mein mic allow karein, ya bina mic practice karein.' : 'Speech capture nahi ho paaya. Dobara try karein ya sentence sun kar boliye.';
    status.classList.add('error');
  };
  recognition.onend = () => { button.disabled = false; button.innerHTML = '<span>◉</span> Mic se practice karein'; };
  button.addEventListener('click', () => {
    try { status.classList.remove('error'); recognition.start(); }
    catch (error) { status.textContent = 'Mic abhi busy hai. Thodi der baad dobara try karein.'; status.classList.add('error'); }
  });
}

document.addEventListener('click', event => {
  const goButton = event.target.closest('[data-go], [data-section]');
  if (goButton) navigate(goButton.dataset.go || goButton.dataset.section);
  const wordButton = event.target.closest('[data-word]');
  if (wordButton) toggleLearnedWord(wordButton.dataset.word);
  const practiceButton = event.target.closest('[data-practice]');
  if (practiceButton) completeWordPractice(practiceButton.dataset.practice);
  const audioButton = event.target.closest('[data-speak]');
  if (audioButton) speak(audioButton.dataset.speak);
  const recallButton = event.target.closest('[data-recall]');
  if (recallButton) {
    if (!progress.revisionSeen.includes(recallButton.dataset.recall)) progress.revisionSeen.push(recallButton.dataset.recall);
    saveProgress();
    renderRevision();
  }
  if (event.target.closest('#reset-revision')) {
    progress.revisionSeen = [];
    saveProgress();
    renderRevision();
  }
});

document.getElementById('listening-play').addEventListener('click', () => speak('I would like a cup of tea, please.', document.getElementById('listening-status')));
document.getElementById('grammar-complete').addEventListener('click', () => { markComplete('grammar-lesson'); showToast('Grammar lesson complete — badhiya kaam!'); });
document.getElementById('conversation-next').addEventListener('click', () => {
  if (activeConversation < conversations.length - 1) activeConversation += 1;
  else { activeConversation = 0; showToast('Conversation complete! Aapne achhi practice ki.'); }
  renderConversation();
});
document.getElementById('reset-progress').addEventListener('click', () => {
  if (!window.confirm('Kya aap apna saved progress reset karna chahte hain? Yeh action undo nahi hoga.')) return;
  progress = { learnedWords: [], completed: [], completedWords: [], activityDates: [], revisionSeen: [], dailyStartDate: getLocalDateKey() };
  saveProgress();
  renderVocabulary();
  renderRevision();
  showToast('Aapka progress reset ho gaya.');
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && document.getElementById('vocabulary-section').classList.contains('active')) renderVocabulary();
});

setupGrammar();
setupReading();
setupListening();
setupSpeaking();
renderConversation();
renderVocabulary();
renderProgress();
saveProgress();
