
/* =====================================================
   REV STUDY — SCHOOL PAGE
   Mauritius Curriculum | Grades 7, 8 and 9
===================================================== */


/* =====================================================
   GRADE INFORMATION
===================================================== */

const gradeContent = {

  7: {
    heading: 'Explore <em>Grade 7.</em>',
    description: 'Build strong foundations, develop essential skills and explore your lower secondary learning journey.',
    focus: 'Foundation learning'
  },

  8: {
    heading: 'Explore <em>Grade 8.</em>',
    description: 'Strengthen your understanding, develop new skills and build on the foundations of Grade 7.',
    focus: 'Developing knowledge'
  },

  9: {
    heading: 'Explore <em>Grade 9.</em>',
    description: 'Consolidate your knowledge, practise independently and prepare for the National Certificate of Education assessment.',
    focus: 'Consolidation and preparation'
  }

};


/* =====================================================
   GRADE 7 MATHEMATICS — LEARNING RESOURCES
===================================================== */

const grade7MathResources = [

  {
    title: 'Types of Numbers and Integers',
    file: 'CHAPTER 1-NUMBERS & INTEGER/REV_STUDY_Grade_7_Mathematics_Chapter_01_Types_of_Numbers_and_Integers.pdf',
    access: 'free',
    price: 0
  },

  {
    title: 'Arithmetic and Operations',
    file: 'CHAPTER 2-ARITHMETIC OPERATIONS & ORDER OF OPERATIONS/REV_STUDY_Grade_7_Mathematics_Chapter_02_Arithmetic_and_Operations.pdf',
    access: 'premium',
    price: 50
  },

  {
    title: 'Number Patterns',
    file: 'CHAPTER 3-NUMBER PATTERNS/REV_STUDY_Grade_7_Mathematics_Chapter_03_Number_Patterns.pdf',
    access: 'premium',
    price: 50
  },

  {
    title: 'Indices and Square Roots',
    file: 'CHAPTER 4-INDICES & SQUARE ROOTS/REV_STUDY_Grade_7_Mathematics_Chapter_04_Indices_and_Square_Roots.pdf',
    access: 'premium',
    price: 50
  },

  {
    title: 'Factors and Multiples',
    file: 'CHAPTER 5-FACTORS & MULTIPLES/REV_STUDY_Grade_7_Mathematics_Chapter_05_Factors_and_Multiples.pdf',
    access: 'premium',
    price: 50
  },

  {
    title: 'Fractions and Decimals',
    file: 'CHAPTER 6-FACTIONS & DECIMALS/REV_STUDY_Grade_7_Mathematics_Chapter_06_Fractions_and_Decimals.pdf',
    access: 'premium',
    price: 50
  },

  {
    title: 'Percentages',
    file: 'CHAPTER 7-PERCENTAGES/REV_STUDY_Grade_7_Mathematics_Chapter_07_Percentages.pdf',
    access: 'premium',
    price: 50
  },

  {
    title: 'Ratio and Proportion',
    file: 'CHAPTER 8-RATION & PROPORTION/REV_STUDY_Grade_7_Mathematics_Chapter_08_Ratio_and_Proportion.pdf',
    access: 'premium',
    price: 50
  }

];


const grade7MathFolder =
  '../RESOURCES/01 – SCHOOL/01 – GRADE 7/04 – MATHEMATICS/01 – COMPLETED NOTES/';


/* =====================================================
   SUBJECT CATALOGUE
===================================================== */

const subjectGroups = [

  {
    title: 'Core Subjects',
    description: 'The main academic subjects within the Grades 7–9 curriculum.',
    subjects: [
      ['English','ENG','Aa','Develop reading, writing, grammar, comprehension and communication.'],
      ['French','FRE','é','Develop French language skills, comprehension, grammar and written expression.'],
      ['Mathematics','MAT','＋','Explore mathematical concepts, calculations, reasoning and problem-solving.'],
      ['Science','SCI','✧','Understand scientific concepts, investigations, explanations and applications.'],
      ['Social & Modern Studies','SMS','◇','Explore history, geography, society and human experiences.'],
      ['Business & Entrepreneurship Education','BEE','$','Develop business awareness, enterprise skills and entrepreneurial thinking.'],
      ['Technology Studies','TS','⌘','Explore Design & Technology and Food & Textiles Studies through practical learning.'],
      ['Information & Communication Technology','ICT','▦','Develop computing knowledge, digital skills and responsible technology use.'],
      ['Art & Design','ART','✧','Develop visual creativity, artistic techniques and design understanding.']
    ]
  },

  {
    title: 'Optional Core Subjects',
    description: 'Additional languages offered according to school availability and student choice.',
    subjects: [
      ['Kreol Morisien','KRE','K','Develop Kreol Morisien reading, writing and communication skills.'],
      ['Arabic','ARA','ع','Explore Arabic vocabulary, reading, writing and language skills.'],
      ['Asian Languages','ASN','文','Explore Hindi, Marathi, Modern Chinese, Tamil, Telugu or Urdu.'],
      ['Other Languages','LAN','Aa','Discover additional languages offered by individual schools.']
    ]
  },

  {
    title: 'Non-Core Subjects',
    description: 'Subjects that support personal development, wellbeing and creative expression.',
    subjects: [
      ['Performing Arts','PA','♫','Explore Dance, Music and Drama through creative expression and performance.'],
      ['Physical Education','PE','↗','Develop physical fitness, movement skills and healthy lifestyle awareness.'],
      ['Life Skills & Values','LSV','♡','Develop personal awareness, positive values and everyday life skills.']
    ]
  },

  {
    title: 'REV STUDY Additional Learning',
    description: 'Extra learning opportunities designed to develop practical skills beyond the school curriculum.',
    subjects: [
      ['Coding & Programming','COD','</>','Explore programming fundamentals, coding logic and computational thinking.'],
      ['Computer Skills','COM','⌘','Develop essential computer knowledge and practical digital skills.'],
      ['Microsoft Office','OFF','▦','Learn Word, Excel and PowerPoint through practical activities.'],
      ['Financial Literacy','FIN','$','Understand budgeting, saving, money management and financial decisions.'],
      ['Study Skills','STU','✎','Improve revision techniques, organisation, note-taking and exam preparation.'],
      ['Critical Thinking','CRT','?','Develop logical reasoning, analysis and problem-solving skills.'],
      ['Communication Skills','COMS','Aa','Improve speaking, writing, listening and presentation skills.'],
      ['General Knowledge','GEN','◎','Discover useful knowledge across science, society, culture and the world.'],
      ['Digital Literacy','DIG','⌘','Learn online safety, digital responsibility and technology awareness.']
    ]
  }

];


/* =====================================================
   PAGE ELEMENTS
===================================================== */

const grid = document.getElementById('subjectGrid');

const buttons = [
  ...document.querySelectorAll('[data-grade]')
];


/* =====================================================
   LOADING GAME STATE
===================================================== */

let loadingGameTimer = null;
let loadingGameInterval = null;
let loadingGameToken = 0;
let loadingGameScore = 0;


/* =====================================================
   PREMIUM READER AND LOADING GAME STYLES
===================================================== */

function addPremiumReaderStyles() {

  if (document.getElementById('revPremiumReaderStyles')) {
    return;
  }

  const style = document.createElement('style');

  style.id = 'revPremiumReaderStyles';

  style.textContent = `

    .school-pdf-frame-wrap {
      position: relative;
      width: 100%;
      overflow: hidden;
      background: #e9e4ef;
      border-radius: 12px;
    }

    .school-pdf-frame-wrap iframe {
      display: block;
      width: 100%;
      height: 720px;
      border: none;
      background: white;
    }

    /* PREMIUM COVER PREVIEW */

    .school-cover-preview {
      display: block;
      width: 100%;
      padding: 35px 20px;
      background: #eee9f4;
      text-align: center;
      box-sizing: border-box;
    }

    .school-cover-preview[hidden] {
      display: none !important;
    }

    .school-cover-preview img {
      display: block;
      width: auto;
      max-width: 100%;
      max-height: 650px;
      height: auto;
      margin: 0 auto;
      object-fit: contain;
      border-radius: 5px;
      box-shadow: 0 12px 35px rgba(30, 20, 45, 0.18);
    }

    .school-cover-caption {
      margin: 16px auto 0;
      color: #71677d;
      font-size: 12px;
      line-height: 1.6;
    }

    .school-cover-error {
      padding: 35px 20px;
      color: #71677d;
      font-size: 14px;
    }

    /* PREMIUM UNLOCK CARD */

    .school-premium-panel {
      display: block;
      padding: 24px 20px;
      background: #f8f5fb;
      border-top: 1px solid #e5d9f0;
    }

    .school-premium-panel[hidden] {
      display: none !important;
    }

    .school-premium-card {
      width: min(100%, 430px);
      margin: 0 auto;
      padding: 30px 26px;
      text-align: center;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.97);
      box-shadow: 0 10px 35px rgba(25, 15, 40, 0.09);
      color: #30243e;
      box-sizing: border-box;
    }

    .school-premium-lock {
      width: 58px;
      height: 58px;
      margin: 0 auto 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: #eee5f8;
      color: #8055a5;
      font-size: 27px;
    }

    .school-premium-label {
      display: inline-block;
      margin-bottom: 12px;
      padding: 6px 13px;
      border-radius: 30px;
      background: #eee5f8;
      color: #8055a5;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.5px;
    }

    .school-premium-card h3 {
      margin: 0 0 10px;
      font-size: 23px;
      color: #30243e;
    }

    .school-premium-card p {
      margin: 0 auto 18px;
      max-width: 330px;
      color: #71677d;
      font-size: 14px;
      line-height: 1.7;
    }

    .school-premium-price {
      display: block;
      margin-bottom: 18px;
      color: #8055a5;
      font-size: 25px;
      font-weight: 800;
    }

    .school-unlock-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 48px;
      padding: 12px 20px;
      border: none;
      border-radius: 10px;
      background: #8055a5;
      color: white;
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;
      box-sizing: border-box;
    }

    .school-unlock-button:hover {
      background: #684087;
      transform: translateY(-2px);
    }

    .school-premium-small {
      display: block;
      margin-top: 13px;
      color: #91869c;
      font-size: 11px;
      line-height: 1.5;
    }

    .school-resource-premium {
      color: #8055a5;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
    }

    .school-premium-list-button {
      cursor: pointer;
    }

    .school-premium-download {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 14px;
      border-radius: 8px;
      border: 1px solid #d8c9e7;
      background: #f4eff9;
      color: #8055a5;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    /* CHAPTER 1 COVER DESIGN NOTICE */

    .school-cover-notice {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin: 22px 0;
      padding: 15px 18px;
      border: 1px solid #e5d9f0;
      border-radius: 12px;
      background: #f8f4fc;
      color: #5d4b70;
    }

    .school-cover-notice-icon {
      flex: 0 0 auto;
      font-size: 19px;
      line-height: 1.4;
    }

    .school-cover-notice strong {
      display: block;
      margin-bottom: 4px;
      color: #684087;
      font-size: 13px;
    }

    .school-cover-notice p {
      margin: 0;
      color: #71677d;
      font-size: 12px;
      line-height: 1.65;
    }


    /* =================================================
       REV STUDY — ANIMATED LOADING GAME
    ================================================= */

    .rev-loading-game {
      position: absolute;
      inset: 0;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      min-height: 480px;
      padding: 25px;
      box-sizing: border-box;
      color: white;
      background:
        radial-gradient(ellipse at 15% 20%, rgba(151, 60, 220, .48), transparent 38%),
        radial-gradient(ellipse at 85% 75%, rgba(220, 45, 175, .38), transparent 40%),
        linear-gradient(135deg, #100a22 0%, #21103c 48%, #100b25 100%);
      font-family: inherit;
      isolation: isolate;
    }

    .rev-loading-game[hidden] {
      display: none !important;
    }

    .rev-loading-game::before,
    .rev-loading-game::after {
      content: "";
      position: absolute;
      inset: -35%;
      z-index: -1;
      pointer-events: none;
      background-image:
        linear-gradient(35deg, transparent 49.7%, rgba(196, 117, 255, .15) 50%, transparent 50.3%),
        linear-gradient(145deg, transparent 49.7%, rgba(255, 100, 220, .12) 50%, transparent 50.3%);
      background-size: 105px 105px, 145px 145px;
      animation: revNetworkDrift 18s linear infinite;
    }

    .rev-loading-game::after {
      opacity: .55;
      transform: rotate(20deg) scale(1.2);
      animation-duration: 25s;
      animation-direction: reverse;
    }

    .rev-game-glow {
      position: absolute;
      width: 260px;
      height: 260px;
      border-radius: 50%;
      background: rgba(179, 74, 255, .16);
      filter: blur(65px);
      pointer-events: none;
      animation: revGlowPulse 3s ease-in-out infinite alternate;
    }

    .rev-game-content {
      position: relative;
      z-index: 2;
      width: min(100%, 480px);
      text-align: center;
    }

    .rev-game-brand {
      margin-bottom: 8px;
      color: #d7b5ff;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 4px;
    }

    .rev-game-content h3 {
      margin: 0 0 8px;
      color: #fff;
      font-size: clamp(24px, 4vw, 34px);
      font-weight: 800;
      letter-spacing: -.8px;
    }

    .rev-game-description {
      margin: 0 auto;
      max-width: 340px;
      color: #d5c6e8;
      font-size: 13px;
      line-height: 1.7;
    }

    .rev-game-stage {
      position: relative;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      height: 170px;
      margin: 12px auto 18px;
      overflow: hidden;
    }

    .rev-game-platform {
      position: absolute;
      bottom: 15px;
      left: 8%;
      right: 8%;
      height: 5px;
      border-radius: 50%;
      background: linear-gradient(90deg, #8d4bff, #ff62d4, #8d4bff);
      box-shadow: 0 0 14px rgba(221, 95, 255, .8);
    }

    .rev-game-rabbit {
      position: relative;
      z-index: 2;
      display: inline-block;
      font-size: 82px;
      line-height: 1;
      filter: drop-shadow(0 8px 15px rgba(235, 100, 255, .4));
      transform-origin: center bottom;
      animation: revRabbitJump 1.15s ease-in-out infinite;
    }

    .rev-game-star {
      position: absolute;
      color: #f6caff;
      font-size: 20px;
      animation: revStarFloat 2.5s ease-in-out infinite;
    }

    .rev-game-star.one {
      left: 18%;
      top: 25%;
    }

    .rev-game-star.two {
      right: 19%;
      top: 15%;
      animation-delay: .6s;
    }

    .rev-game-star.three {
      right: 30%;
      top: 55%;
      font-size: 13px;
      animation-delay: 1s;
    }

    .rev-game-score-row {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      margin: 0 auto 17px;
      color: #e9d9ff;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .rev-game-score {
      color: #ffb8f0;
      font-size: 17px;
      font-variant-numeric: tabular-nums;
    }

    .rev-game-progress-track {
      width: min(100%, 350px);
      height: 8px;
      margin: 0 auto 12px;
      overflow: hidden;
      border: 1px solid rgba(255,255,255,.18);
      border-radius: 20px;
      background: rgba(255,255,255,.12);
    }

    .rev-game-progress-bar {
      width: 8%;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, #9a5bff, #f05dcf, #ffb2e9);
      box-shadow: 0 0 15px rgba(238, 96, 255, .8);
      transition: width .35s ease;
    }

    .rev-game-status {
      min-height: 20px;
      margin: 0;
      color: #d4c2e9;
      font-size: 12px;
      letter-spacing: .3px;
    }

    .rev-game-skip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-top: 22px;
      padding: 10px 22px;
      border: 1px solid rgba(255,255,255,.35);
      border-radius: 30px;
      background: rgba(255,255,255,.09);
      color: #fff;
      font: inherit;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1px;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transform: translateY(7px);
      transition: opacity .25s ease, transform .25s ease, background .2s ease;
    }

    .rev-game-skip.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .rev-game-skip:hover {
      background: rgba(255,255,255,.2);
    }

    @keyframes revRabbitJump {
      0%, 100% {
        transform: translateY(0) rotate(0deg);
      }
      45% {
        transform: translateY(-65px) rotate(-5deg);
      }
      55% {
        transform: translateY(-65px) rotate(5deg);
      }
    }

    @keyframes revNetworkDrift {
      from {
        background-position: 0 0, 0 0;
      }
      to {
        background-position: 210px 160px, -180px 210px;
      }
    }

    @keyframes revGlowPulse {
      from {
        transform: scale(.85);
        opacity: .55;
      }
      to {
        transform: scale(1.2);
        opacity: 1;
      }
    }

    @keyframes revStarFloat {
      0%, 100% {
        transform: translateY(0) scale(.85);
        opacity: .5;
      }
      50% {
        transform: translateY(-15px) scale(1.2);
        opacity: 1;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .rev-loading-game *,
      .rev-loading-game::before,
      .rev-loading-game::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
      }
    }

    @media (max-width: 600px) {

      .school-pdf-frame-wrap iframe {
        height: 550px;
      }

      .school-cover-preview {
        padding: 20px 12px;
      }

      .school-cover-preview img {
        max-height: 520px;
      }

      .school-premium-card {
        padding: 24px 18px;
      }

      .school-premium-card h3 {
        font-size: 20px;
      }

      .school-cover-notice {
        padding: 13px;
      }

      .rev-loading-game {
        min-height: 450px;
        padding: 18px;
      }

      .rev-game-stage {
        height: 145px;
      }

      .rev-game-rabbit {
        font-size: 72px;
      }

    }

  `;

  document.head.appendChild(style);

}


/* =====================================================
   CREATE THE LOADING GAME
===================================================== */

function createLoadingGame() {

  const frameWrap = document.getElementById('schoolPdfFrameWrap');

  if (!frameWrap || document.getElementById('revLoadingGame')) {
    return;
  }

  frameWrap.insertAdjacentHTML('beforeend', `

    <div
      class="rev-loading-game"
      id="revLoadingGame"
      hidden
      role="status"
      aria-live="polite"
    >

      <div class="rev-game-glow"></div>

      <div class="rev-game-content">

        <div class="rev-game-brand">
          REV STUDY
        </div>

        <h3>Preparing your learning space.</h3>

        <p class="rev-game-description">
          A little patience goes a long way.
          Our little explorer is getting your chapter ready!
        </p>

        <div class="rev-game-stage">

          <span class="rev-game-star one">✦</span>
          <span class="rev-game-star two">✧</span>
          <span class="rev-game-star three">✦</span>

          <span class="rev-game-rabbit" aria-hidden="true">
            🐰
          </span>

          <div class="rev-game-platform"></div>

        </div>

        <div class="rev-game-score-row">
          <span>EXPLORER SCORE</span>
          <span class="rev-game-score" id="revGameScore">000</span>
        </div>

        <div
          class="rev-game-progress-track"
          role="progressbar"
          aria-label="Loading progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="8"
          id="revGameProgressTrack"
        >

          <div
            class="rev-game-progress-bar"
            id="revGameProgressBar"
          ></div>

        </div>

        <p class="rev-game-status" id="revGameStatus">
          Gathering your learning materials...
        </p>

        <button
          type="button"
          class="rev-game-skip"
          id="revGameSkip"
        >
          SKIP ANIMATION →
        </button>

      </div>

    </div>

  `);

}


/* =====================================================
   STOP LOADING GAME TIMERS
===================================================== */

function stopLoadingGameTimers() {

  if (loadingGameTimer) {
    clearTimeout(loadingGameTimer);
    loadingGameTimer = null;
  }

  if (loadingGameInterval) {
    clearInterval(loadingGameInterval);
    loadingGameInterval = null;
  }

}


/* =====================================================
   HIDE LOADING GAME
===================================================== */

function hideLoadingGame(token = loadingGameToken) {

  if (token !== loadingGameToken) {
    return;
  }

  stopLoadingGameTimers();

  const game = document.getElementById('revLoadingGame');

  if (game) {
    game.hidden = true;
  }

}


/* =====================================================
   SHOW LOADING GAME
===================================================== */

function showLoadingGame() {

  createLoadingGame();

  const game = document.getElementById('revLoadingGame');

  if (!game) return;

  stopLoadingGameTimers();

  loadingGameToken++;
  const currentToken = loadingGameToken;

  loadingGameScore = 0;

  const score = document.getElementById('revGameScore');
  const progress = document.getElementById('revGameProgressBar');
  const progressTrack = document.getElementById('revGameProgressTrack');
  const status = document.getElementById('revGameStatus');
  const skip = document.getElementById('revGameSkip');

  if (score) {
    score.textContent = '000';
  }

  if (progress) {
    progress.style.width = '8%';
  }

  if (progressTrack) {
    progressTrack.setAttribute('aria-valuenow', '8');
  }

  if (status) {
    status.textContent = 'Gathering your learning materials...';
  }

  if (skip) {
    skip.classList.remove('visible');
  }

  game.hidden = false;

  /* Show Skip after four seconds */

  loadingGameTimer = setTimeout(() => {

    if (currentToken !== loadingGameToken) return;

    if (skip) {
      skip.classList.add('visible');
    }

  }, 4000);


  /* Animate score and progress while loading */

  loadingGameInterval = setInterval(() => {

    if (currentToken !== loadingGameToken) return;

    loadingGameScore += Math.floor(Math.random() * 8) + 3;

    if (score) {
      score.textContent =
        String(loadingGameScore).padStart(3, '0');
    }

    const currentWidth = Math.min(
      88,
      8 + Math.floor(loadingGameScore / 3)
    );

    if (progress) {
      progress.style.width = currentWidth + '%';
    }

    if (progressTrack) {
      progressTrack.setAttribute(
        'aria-valuenow',
        String(currentWidth)
      );
    }

    if (status) {

      const messages = [
        'Gathering your learning materials...',
        'Waking up our little explorer...',
        'Preparing your chapter...',
        'Almost ready. Keep exploring!',
        'Making your learning space comfortable...'
      ];

      const messageIndex =
        Math.floor(loadingGameScore / 25) % messages.length;

      status.textContent = messages[messageIndex];

    }

  }, 500);

}


/* =====================================================
   FINISH LOADING GAME
===================================================== */

function finishLoadingGame(token = loadingGameToken) {

  if (token !== loadingGameToken) {
    return;
  }

  const game = document.getElementById('revLoadingGame');

  if (!game || game.hidden) {
    stopLoadingGameTimers();
    return;
  }

  const progress = document.getElementById('revGameProgressBar');
  const progressTrack = document.getElementById('revGameProgressTrack');
  const status = document.getElementById('revGameStatus');

  if (progress) {
    progress.style.width = '100%';
  }

  if (progressTrack) {
    progressTrack.setAttribute('aria-valuenow', '100');
  }

  if (status) {
    status.textContent = 'Your chapter is ready. Happy learning!';
  }

  stopLoadingGameTimers();

  /* Brief finishing moment before revealing the resource */

  setTimeout(() => {

    if (token !== loadingGameToken) return;

    hideLoadingGame(token);

  }, 350);

}


/* =====================================================
   SKIP BUTTON
===================================================== */

document.addEventListener('click', event => {

  if (event.target.closest('#revGameSkip')) {

    /*
      Skipping hides the animation only.
      The chapter continues loading normally.
    */

    hideLoadingGame();

  }

});


/* =====================================================
   CREATE GRADE 7 MATHEMATICS RESOURCE PANEL
===================================================== */

function createMathResourcePanel() {

  if (!grid || document.getElementById('grade7MathResources')) {
    return;
  }

  addPremiumReaderStyles();

  grid.insertAdjacentHTML('afterend', `
    <section
      class="school-resource-library"
      id="grade7MathResources"
      hidden
    >

      <div class="school-resource-heading">

        <span class="subject-code">REV STUDY / GRADE 7</span>

        <h2>Mathematics <em>Learning Resources.</em></h2>

        <p>
          Explore your chapter notes. Read the free sample
          or unlock premium chapters for complete access.
        </p>

        <span class="school-resource-count">
          8 Chapters Available
        </span>

      </div>


      <div class="school-cover-notice" role="note">

        <span class="school-cover-notice-icon" aria-hidden="true">
          ⓘ
        </span>

        <div>
          <strong>Cover Design Notice</strong>

          <p>
            Chapter 1's cover may appear slightly different
            in size or alignment due to a formatting variation.
            Please be assured that the study content is complete
            and correct. The other chapter covers display as intended.
          </p>
        </div>

      </div>


      <div class="school-resource-list" id="grade7MathList">

        ${grade7MathResources.map((resource, index) => {

          const filePath = grade7MathFolder + resource.file;
          const isFree = resource.access === 'free';

          return `
            <article class="school-resource-item">

              <div class="school-resource-number">
                ${String(index + 1).padStart(2, '0')}
              </div>

              <div class="school-resource-info">

                <h3>Chapter ${index + 1}</h3>

                <p>${resource.title}</p>

                ${
                  isFree
                    ? '<span>FREE · PDF Learning Notes</span>'
                    : '<span class="school-resource-premium">PREMIUM · Rs 50.00</span>'
                }

              </div>


              <div class="school-resource-actions">

                <button
                  type="button"
                  class="school-read-button ${isFree ? '' : 'school-premium-list-button'}"
                  data-read-pdf="${filePath}"
                  data-pdf-title="${resource.title}"
                  data-pdf-access="${resource.access}"
                  data-chapter-number="${index + 1}"
                >
                  ${isFree ? 'Read Online' : 'Preview Cover'}
                </button>

                ${
                  isFree
                    ? `
                      <a
                        class="school-download-button"
                        href="${filePath}"
                        download
                      >
                        Download PDF
                      </a>
                    `
                    : `
                      <button
                        type="button"
                        class="school-premium-download"
                        data-premium-download
                      >
                        🔒 Premium Download
                      </button>
                    `
                }

              </div>

            </article>
          `;

        }).join('')}

      </div>


      <!-- PDF AND PREMIUM COVER PREVIEW -->

      <div class="school-pdf-viewer" id="schoolPdfViewer" hidden>

        <div class="school-pdf-viewer-heading">

          <div>
            <span>NOW READING</span>
            <h3 id="schoolPdfTitle">Chapter preview</h3>
          </div>

          <button
            type="button"
            id="closeSchoolPdf"
            class="school-close-pdf"
          >
            Close Preview ×
          </button>

        </div>


        <div class="school-pdf-frame-wrap" id="schoolPdfFrameWrap">

          <!-- FREE CHAPTER PDF READER -->

          <iframe
            id="schoolPdfFrame"
            title="Grade 7 Mathematics PDF reader"
            width="100%"
            height="720"
          ></iframe>


          <!-- PREMIUM CHAPTER COVER IMAGE -->

          <div
            class="school-cover-preview"
            id="schoolCoverPreview"
            hidden
          >

            <img
              id="schoolCoverImage"
              src=""
              alt="Premium chapter cover preview"
            >

            <p class="school-cover-caption">
              Cover preview only · Complete study notes are locked
            </p>

          </div>


          <!-- PREMIUM UNLOCK CARD -->

          <div
            class="school-premium-panel"
            id="schoolPremiumPanel"
            hidden
          >

            <div class="school-premium-card">

              <div class="school-premium-lock">
                🔒
              </div>

              <span class="school-premium-label">
                PREMIUM CHAPTER
              </span>

              <h3 id="schoolPremiumTitle">
                Unlock this chapter
              </h3>

              <p>
                You're viewing the cover of this chapter.
                Purchase access to read and download the
                complete study notes.
              </p>

              <span class="school-premium-price">
                Rs 50.00
              </span>

              <a
                href="#"
                id="schoolUnlockButton"
                class="school-unlock-button"
              >
                Unlock This Chapter
              </a>

              <span class="school-premium-small">
                One-time purchase · Individual chapter access
              </span>

            </div>

          </div>


          <!-- ANIMATED LOADING GAME IS CREATED HERE -->

        </div>


        <p class="school-pdf-fallback" id="schoolPdfFallback">

          If the PDF does not appear,

          <a
            id="schoolPdfNewTab"
            href="#"
            target="_blank"
            rel="noopener"
          >
            open it in a new tab
          </a>.

        </p>

      </div>

    </section>
  `);

  createLoadingGame();

}


/* =====================================================
   SUBJECT CARDS
===================================================== */

function createSubjectCard(subject, grade) {

  const [name, code, symbol, description] = subject;

  const featured =
    String(grade) === '8' && name === 'Mathematics';

  const hasGrade7Math =
    String(grade) === '7' && name === 'Mathematics';

  let status = 'Resources in preparation';
  let link = '';

  if (featured) {

    status = 'Sample listing available';

    link = `
      <a
        href="product.html?product=math8"
        class="subject-link"
      >
        View sample resource <span>↗</span>
      </a>
    `;

  } else if (hasGrade7Math) {

    status = '8 chapters available';

    link = `
      <button
        type="button"
        class="subject-link"
        data-open-grade7-math
      >
        View learning resources <span>↗</span>
      </button>
    `;

  }

  return `
    <article class="subject-card ${
      featured || hasGrade7Math ? 'subject-featured' : ''
    }">

      <span class="subject-code">SCH / ${code}</span>

      <span class="subject-symbol">${symbol}</span>

      <h3>${name}</h3>

      <p>${description}</p>

      <span class="subject-status">${status}</span>

      ${link}

    </article>
  `;
}


/* =====================================================
   DISPLAY SELECTED GRADE
===================================================== */

function renderGrade(grade) {

  const data = gradeContent[grade];

  if (!data || !grid) return;

  createMathResourcePanel();

  const eyebrow = document.getElementById('subjectEyebrow');
  const heading = document.getElementById('subjectHeading');
  const description = document.getElementById('subjectDescription');

  if (eyebrow) {
    eyebrow.textContent = `GRADE ${grade} · SUBJECT AREAS`;
  }

  if (heading) {
    heading.innerHTML = data.heading;
  }

  if (description) {
    description.textContent = data.description;
  }

  grid.innerHTML = subjectGroups.map(group => {

    const cards = group.subjects.map(subject => {

      return createSubjectCard(subject, grade);

    }).join('');

    return `
      <section class="subject-group">

        <div class="subject-group-heading">
          <h2>${group.title}</h2>
          <p>${group.description}</p>
        </div>

        ${cards}

      </section>
    `;

  }).join('');


  const resourcePanel =
    document.getElementById('grade7MathResources');

  if (resourcePanel && String(grade) !== '7') {
    resourcePanel.hidden = true;
    closeSchoolPdfViewer();
  }


  buttons.forEach(button => {

    const active =
      button.dataset.grade === String(grade);

    button.classList.toggle('selected', active);

    button.setAttribute(
      'aria-pressed',
      String(active)
    );

  });

}


/* =====================================================
   OPEN GRADE 7 MATHEMATICS RESOURCES
===================================================== */

if (grid) {

  grid.addEventListener('click', event => {

    const openButton =
      event.target.closest('[data-open-grade7-math]');

    if (!openButton) return;

    const panel =
      document.getElementById('grade7MathResources');

    if (!panel) return;

    panel.hidden = false;

    panel.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  });

}


/* =====================================================
   CLOSE PDF / PREMIUM PREVIEW
===================================================== */

function closeSchoolPdfViewer() {

  const viewer = document.getElementById('schoolPdfViewer');
  const frame = document.getElementById('schoolPdfFrame');
  const coverPreview = document.getElementById('schoolCoverPreview');
  const coverImage = document.getElementById('schoolCoverImage');
  const premiumPanel = document.getElementById('schoolPremiumPanel');
  const fallback = document.getElementById('schoolPdfFallback');

  /* Invalidate any previous loading operation */

  loadingGameToken++;
  stopLoadingGameTimers();

  const game = document.getElementById('revLoadingGame');

  if (game) {
    game.hidden = true;
  }

  if (viewer) {
    viewer.hidden = true;
  }

  if (frame) {
    frame.onload = null;
    frame.src = '';
    frame.style.display = '';
  }

  if (coverPreview) {
    coverPreview.hidden = true;
  }

  if (coverImage) {
    coverImage.onload = null;
    coverImage.onerror = null;
    coverImage.src = '';
  }

  if (premiumPanel) {
    premiumPanel.hidden = true;
  }

  if (fallback) {
    fallback.hidden = false;
  }

}


/* =====================================================
   PDF READER — FREE ACCESS / PREMIUM COVER PREVIEW
===================================================== */

document.addEventListener('click', event => {

  const readButton = event.target.closest('[data-read-pdf]');

  if (readButton) {

    const filePath = readButton.dataset.readPdf;
    const title = readButton.dataset.pdfTitle;
    const access = readButton.dataset.pdfAccess;
    const chapterNumber = Number(readButton.dataset.chapterNumber);

    const viewer = document.getElementById('schoolPdfViewer');
    const frame = document.getElementById('schoolPdfFrame');
    const titleElement = document.getElementById('schoolPdfTitle');
    const newTabLink = document.getElementById('schoolPdfNewTab');
    const coverPreview = document.getElementById('schoolCoverPreview');
    const coverImage = document.getElementById('schoolCoverImage');
    const premiumPanel = document.getElementById('schoolPremiumPanel');
    const premiumTitle = document.getElementById('schoolPremiumTitle');
    const unlockButton = document.getElementById('schoolUnlockButton');
    const fallback = document.getElementById('schoolPdfFallback');

    if (!viewer || !frame || !coverPreview || !premiumPanel) return;

    const isPremium = access === 'premium';

    /* Invalidate the previous loading operation */

    loadingGameToken++;
    stopLoadingGameTimers();

    const currentToken = loadingGameToken;

    if (titleElement) {
      titleElement.textContent = title;
    }

    /* Prepare the correct content before loading */

    frame.onload = null;

    if (isPremium) {

      frame.src = '';
      frame.style.display = 'none';

      coverPreview.hidden = false;
      premiumPanel.hidden = false;

      if (premiumTitle) {
        premiumTitle.textContent = title;
      }

      if (unlockButton) {
        unlockButton.href =
          `product.html?product=grade7math_ch${chapterNumber}`;
      }

      if (fallback) {
        fallback.hidden = true;
      }

    } else {

      frame.style.display = 'block';

      coverPreview.hidden = true;
      premiumPanel.hidden = true;

      if (coverImage) {
        coverImage.onload = null;
        coverImage.onerror = null;
        coverImage.src = '';
      }

      if (newTabLink) {
        newTabLink.href = filePath;
      }

      if (fallback) {
        fallback.hidden = false;
      }

    }

    /* Show the reader and loading game */

    viewer.hidden = false;

    showLoadingGame();

    viewer.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });


    /* ================================================
       PREMIUM CHAPTER — LOAD COVER IMAGE
    ================================================ */

    if (isPremium) {

      const coverPath =
        `PREVIEWS/GRADE%207/chapter-${String(chapterNumber).padStart(2, '0')}.jpg`;

      if (coverImage) {

        coverImage.onload = function () {

          finishLoadingGame(currentToken);

        };

        coverImage.onerror = function () {

          if (currentToken !== loadingGameToken) return;

          /*
            Preserve the image element so future chapter
            previews can still use it.
          */

          coverImage.style.display = 'none';

          const oldError =
            coverPreview.querySelector('.school-cover-error');

          if (!oldError) {

            const error = document.createElement('div');

            error.className = 'school-cover-error';

            error.innerHTML = `
              <strong>Cover preview unavailable.</strong>
              <p>Please try again later.</p>
            `;

            coverPreview.insertBefore(error, coverImage);

          }

          finishLoadingGame(currentToken);

        };

        coverImage.style.display = 'block';

        const existingError =
          coverPreview.querySelector('.school-cover-error');

        if (existingError) {
          existingError.remove();
        }

        coverImage.src = coverPath;

      } else {

        finishLoadingGame(currentToken);

      }

    } else {

      /* ==============================================
         FREE CHAPTER — LOAD COMPLETE PDF
      ============================================== */

      frame.onload = function () {

        finishLoadingGame(currentToken);

      };

      frame.src = filePath;

    }

  }


  /* PREMIUM DOWNLOAD */

  if (event.target.closest('[data-premium-download]')) {

    alert(
      '🔒 This chapter is Premium. Purchase access to unlock the complete notes and download the PDF.'
    );

  }


  /* CLOSE PREVIEW */

  if (event.target.closest('#closeSchoolPdf')) {

    closeSchoolPdfViewer();

  }

});


/* =====================================================
   GRADE BUTTONS
===================================================== */

buttons.forEach(button => {

  button.addEventListener('click', () => {

    renderGrade(button.dataset.grade);

  });

});


/* =====================================================
   FOOTER YEAR
===================================================== */

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}


/* =====================================================
   INITIAL GRADE
===================================================== */

renderGrade('7');
