/* ==========================================================================
   HireReady AI - AI Mock Interview Module
   Purpose: Manage interview configuration, question selection, countdown timer,
            Speech Recognition voice input (when browser-supported), simulated
            rule-based evaluation, keyword-driven follow-up questions, and
            final interview report generation.
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    config: {
      company: 'Google',
      role: 'Software Developer',
      type: 'Mixed',
      difficulty: 'Intermediate',
      durationMinutes: 15
    },
    questions: [],
    currentIndex: 0,
    isFollowUpActive: false,
    activeFollowUpPrompt: '',
    currentSubmitted: false,
    evaluations: [],          // Stores simulated scores + feedback per response
    timerId: null,
    secondsRemaining: 900,
    speechRecognition: null,
    isRecording: false
  };

  /**
   * Helper to create DOM elements cleanly.
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /**
   * Formats seconds as MM:SS.
   */
  function formatTime(totalSec) {
    const safe = Math.max(0, totalSec);
    const mins = String(Math.floor(safe / 60)).padStart(2, '0');
    const secs = String(safe % 60).padStart(2, '0');
    return mins + ':' + secs;
  }

  /**
   * Switches active screen among setupView, interviewView, and reportView.
   */
  function showView(viewId) {
    ['setupView', 'interviewView', 'reportView'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('is-hidden', id !== viewId);
    });
  }

  /**
   * Builds a 4-question interview set matching selected Role, Type, and Difficulty.
   */
  function buildInterviewQuestions(config) {
    const bank = (window.HireReady.mockInterviewData && window.HireReady.mockInterviewData.questionBank) || [];

    // Filter by type (Mixed allows all types) and role
    let pool = bank.filter(function (q) {
      const typeMatch = config.type === 'Mixed' || q.type === config.type;
      const roleMatch = q.roles.includes(config.role);
      return typeMatch && roleMatch;
    });

    // Prioritize matching difficulty first, then fall back so session always has up to 4 questions
    const diffPreferred = pool.filter(function (q) {
      return q.difficulty === config.difficulty;
    });
    const remaining = pool.filter(function (q) {
      return q.difficulty !== config.difficulty;
    });

    let combined = diffPreferred.concat(remaining);

    // If a strict filter yields fewer than 3 questions, supplement from matching type across roles
    if (combined.length < 3) {
      const extra = bank.filter(function (q) {
        const typeMatch = config.type === 'Mixed' || q.type === config.type;
        return typeMatch && !combined.includes(q);
      });
      combined = combined.concat(extra);
    }

    return combined.slice(0, 4);
  }

  /**
   * Stops the interview countdown timer and voice recording if active.
   */
  function stopTimerAndVoice() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    if (state.isRecording && state.speechRecognition) {
      try {
        state.speechRecognition.stop();
      } catch (error) {
        // Ignore stop error
      }
    }
  }

  /**
   * Starts the overall interview countdown timer.
   */
  function startInterviewTimer() {
    stopTimerAndVoice();
    state.secondsRemaining = state.config.durationMinutes * 60;

    const timerDisplay = document.getElementById('interviewTimerDisplay');
    const timerPill = document.getElementById('interviewTimerPill');

    function updateTimerUI() {
      if (timerDisplay) timerDisplay.textContent = formatTime(state.secondsRemaining);
      if (timerPill) timerPill.classList.toggle('is-warning', state.secondsRemaining <= 60);
    }

    updateTimerUI();

    state.timerId = setInterval(function () {
      state.secondsRemaining -= 1;
      updateTimerUI();

      if (state.secondsRemaining <= 0) {
        stopTimerAndVoice();
        window.HireReady.utils.showToast('Time is up! Generating your interview report.');
        finishInterview();
      }
    }, 1000);
  }

  /**
   * Initializes browser Web Speech API (SpeechRecognition) if supported.
   */
  function initSpeechRecognition() {
    const voiceBtn = document.getElementById('voiceInputBtn');
    const voiceLabel = document.getElementById('voiceBtnLabel');
    const avatarRing = document.getElementById('aiAvatarRing');
    const answerBox = document.getElementById('answerTextarea');

    if (!voiceBtn) return;

    const SpeechRecognitionCtor =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      voiceBtn.disabled = true;
      if (voiceLabel) voiceLabel.textContent = 'Voice Input Unsupported';
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = true;
    state.speechRecognition = recognition;

    recognition.onstart = function () {
      state.isRecording = true;
      voiceBtn.classList.add('is-recording');
      voiceLabel.textContent = 'Stop Voice Input';
      if (avatarRing) avatarRing.classList.add('is-listening');
      document.getElementById('aiStatusBox').textContent =
        'Listening via browser Speech Recognition... speak clearly.';
    };

    recognition.onresult = function (event) {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + ' ';
        }
      }
      if (transcript && answerBox) {
        answerBox.value = (answerBox.value ? answerBox.value.trimEnd() + ' ' : '') + transcript.trim();
      }
    };

    recognition.onerror = function () {
      state.isRecording = false;
      voiceBtn.classList.remove('is-recording');
      voiceLabel.textContent = 'Start Voice Input';
      if (avatarRing) avatarRing.classList.remove('is-listening');
      window.HireReady.utils.showToast('Microphone unavailable or permission denied.');
    };

    recognition.onend = function () {
      state.isRecording = false;
      voiceBtn.classList.remove('is-recording');
      voiceLabel.textContent = 'Start Voice Input';
      if (avatarRing) avatarRing.classList.remove('is-listening');
    };

    voiceBtn.addEventListener('click', function () {
      if (state.isRecording) {
        recognition.stop();
      } else {
        try {
          recognition.start();
        } catch (error) {
          window.HireReady.utils.showToast('Could not start microphone.');
        }
      }
    });
  }

  /**
   * Simulated rule-based answer evaluation (explicitly NOT a live LLM).
   * Evaluates word count, keyword overlap, and structured explanation cues.
   */
  function simulateAnswerEvaluation(question, answerText) {
    const clean = answerText.trim();
    const lower = clean.toLowerCase();
    const words = clean ? clean.split(/\s+/).length : 0;

    // Keyword matching against sample expected concepts
    const keywords = question.keywords || [];
    const matchedKeywords = keywords.filter(function (kw) {
      return lower.includes(kw.toLowerCase());
    });
    const keywordRatio = keywords.length ? matchedKeywords.length / Math.min(4, keywords.length) : 0.5;

    // Structure cues (examples, reasoning words, STAR cues)
    const structureCues = ['because', 'example', 'for instance', 'trade-off', 'result', 'therefore', 'first', 'second'];
    const cueHits = structureCues.filter(function (cue) {
      return lower.includes(cue);
    }).length;

    const lengthFactor = Math.min(1, words / 45);
    const relevance = Math.min(96, Math.round(45 + keywordRatio * 35 + lengthFactor * 16));
    const accuracy = Math.min(95, Math.round(40 + keywordRatio * 45 + (cueHits > 0 ? 8 : 0)));
    const clarity = Math.min(95, Math.round(48 + lengthFactor * 28 + Math.min(3, cueHits) * 6));
    const completeness = Math.min(95, Math.round(35 + lengthFactor * 42 + keywordRatio * 18));

    const suggestions = [];
    if (words < 25) {
      suggestions.push('Expand your explanation with concrete steps or a real project example.');
    }
    if (matchedKeywords.length < 2 && keywords.length) {
      suggestions.push('Include core domain terms such as: ' + keywords.slice(0, 3).join(', ') + '.');
    }
    if (cueHits === 0) {
      suggestions.push('Structure your answer using "because", trade-offs, or STAR outcomes for higher clarity.');
    }
    if (!suggestions.length) {
      suggestions.push('Strong structured response! Practice tightening delivery into a concise 60–90 second pitch.');
    }

    return {
      relevance: relevance,
      accuracy: accuracy,
      clarity: clarity,
      completeness: completeness,
      suggestions: suggestions,
      matchedKeywords: matchedKeywords,
      topicSuggestion: question.topicSuggestion
    };
  }

  /**
   * Selects a relevant follow-up question based on keywords in the student's previous answer.
   */
  function pickFollowUpQuestion(question, answerText) {
    const lower = answerText.toLowerCase();
    const followUps = question.followUps;
    if (!followUps) return '';

    if (followUps.keywordMatch && Array.isArray(followUps.keywordMatch.trigger)) {
      const triggered = followUps.keywordMatch.trigger.some(function (word) {
        return lower.includes(word.toLowerCase());
      });
      if (triggered) {
        return followUps.keywordMatch.question;
      }
    }
    return followUps.default || '';
  }

  /**
   * Renders the current main question (or active follow-up) in the interview stage.
   */
  function renderCurrentQuestion() {
    const question = state.questions[state.currentIndex];
    if (!question) return;

    const total = state.questions.length;
    const num = state.currentIndex + 1;
    const pct = Math.round((num / total) * 100);

    document.getElementById('interviewProgressLabel').textContent =
      'Question ' + num + ' of ' + total + (state.isFollowUpActive ? ' (Follow-Up)' : '');
    document.getElementById('interviewProgressPct').textContent = pct + '%';
    document.getElementById('interviewProgressFill').style.width = pct + '%';

    document.getElementById('questionCategoryBadge').textContent = question.type;
    document.getElementById('questionTopicHint').textContent = question.topicSuggestion;

    const followUpBanner = document.getElementById('followUpActiveBanner');
    followUpBanner.classList.toggle('is-hidden', !state.isFollowUpActive);

    document.getElementById('interviewQuestionPrompt').textContent = state.isFollowUpActive
      ? state.activeFollowUpPrompt
      : question.prompt;

    document.getElementById('answerTextarea').value = '';
    document.getElementById('evaluationCard').classList.add('is-hidden');
    document.getElementById('followUpPromptBox').classList.add('is-hidden');

    state.currentSubmitted = false;
    const nextBtn = document.getElementById('nextQuestionBtn');
    nextBtn.disabled = true;
    nextBtn.textContent =
      state.currentIndex === total - 1 ? 'Finish Interview \u2192' : 'Next Question \u2192';

    document.getElementById('aiStatusBox').textContent = state.isFollowUpActive
      ? 'Follow-up active! Elaborate on your previous answer.'
      : 'Question ' + num + ' presented. Submit your answer to receive simulated feedback.';
  }

  /**
   * Handles Submit Answer: validates input, runs simulated evaluation, and shows follow-up.
   */
  function handleSubmitAnswer() {
    const question = state.questions[state.currentIndex];
    const answerText = document.getElementById('answerTextarea').value.trim();
    const showToast = window.HireReady.utils.showToast;

    if (!answerText) {
      showToast('Please type or dictate an answer before submitting.');
      return;
    }

    if (state.isRecording && state.speechRecognition) {
      state.speechRecognition.stop();
    }

    const evalResult = simulateAnswerEvaluation(question, answerText);
    state.evaluations.push({
      questionPrompt: state.isFollowUpActive ? state.activeFollowUpPrompt : question.prompt,
      isFollowUp: state.isFollowUpActive,
      answerText: answerText,
      result: evalResult
    });

    // Populate Simulated Evaluation Card
    document.getElementById('evalRelevanceVal').textContent = evalResult.relevance + '%';
    document.getElementById('evalRelevanceBar').style.width = evalResult.relevance + '%';
    document.getElementById('evalAccuracyVal').textContent = evalResult.accuracy + '%';
    document.getElementById('evalAccuracyBar').style.width = evalResult.accuracy + '%';
    document.getElementById('evalClarityVal').textContent = evalResult.clarity + '%';
    document.getElementById('evalClarityBar').style.width = evalResult.clarity + '%';
    document.getElementById('evalCompletenessVal').textContent = evalResult.completeness + '%';
    document.getElementById('evalCompletenessBar').style.width = evalResult.completeness + '%';

    document.getElementById('evalSuggestionBox').textContent =
      'Improvement Suggestions: ' + evalResult.suggestions.join(' ');

    document.getElementById('evaluationCard').classList.remove('is-hidden');

    // Offer contextual follow-up only after a main question (not recursively after a follow-up)
    const followUpBox = document.getElementById('followUpPromptBox');
    if (!state.isFollowUpActive) {
      const followUpQ = pickFollowUpQuestion(question, answerText);
      if (followUpQ) {
        state.activeFollowUpPrompt = followUpQ;
        document.getElementById('followUpPreviewText').textContent = followUpQ;
        followUpBox.classList.remove('is-hidden');
      } else {
        followUpBox.classList.add('is-hidden');
      }
    } else {
      followUpBox.classList.add('is-hidden');
    }

    state.currentSubmitted = true;
    document.getElementById('nextQuestionBtn').disabled = false;
    document.getElementById('aiStatusBox').textContent =
      'Simulated evaluation ready. Answer the follow-up or proceed to the next question.';
  }

  /**
   * Moves to the next main question or finishes the interview.
   */
  function handleNextQuestion() {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      state.isFollowUpActive = false;
      state.activeFollowUpPrompt = '';
      renderCurrentQuestion();
    } else {
      finishInterview();
    }
  }

  /**
   * Computes final simulated report metrics and displays Report View.
   */
  function finishInterview() {
    stopTimerAndVoice();
    showView('reportView');

    const count = state.evaluations.length;
    document.getElementById('reportMeta').textContent =
      state.config.company +
      ' \u2022 ' +
      state.config.role +
      ' \u2022 ' +
      state.config.type +
      ' (' +
      state.config.difficulty +
      ')';

    if (!count) {
      document.getElementById('reportOverallScore').textContent = '0';
      document.getElementById('reportCategoryScores').innerHTML =
        '<p class="text-muted">No answers were submitted during this session.</p>';
      document.getElementById('reportStrengths').innerHTML =
        '<li>Completed session setup and explored interview questions.</li>';
      document.getElementById('reportWeaknesses').innerHTML =
        '<li>No answers submitted for simulated evaluation.</li>';
      document.getElementById('reportTopics').innerHTML =
        '<li>Retry the mock interview and submit at least one written or spoken response.</li>';
      document.getElementById('reportNextSteps').innerHTML =
        '<li>Practice 1–2 core questions in Technical Preparation or DSA & Coding first.</li>';
      return;
    }

    const totals = state.evaluations.reduce(
      function (acc, item) {
        acc.relevance += item.result.relevance;
        acc.accuracy += item.result.accuracy;
        acc.clarity += item.result.clarity;
        acc.completeness += item.result.completeness;
        return acc;
      },
      { relevance: 0, accuracy: 0, clarity: 0, completeness: 0 }
    );

    const avgRel = Math.round(totals.relevance / count);
    const avgAcc = Math.round(totals.accuracy / count);
    const avgCla = Math.round(totals.clarity / count);
    const avgCom = Math.round(totals.completeness / count);
    const overall = Math.round((avgRel + avgAcc + avgCla + avgCom) / 4);

    document.getElementById('reportOverallScore').textContent = String(overall);

    // Category-wise score bars
    const catWrap = document.getElementById('reportCategoryScores');
    catWrap.innerHTML = '';
    [
      { label: 'Answer Relevance', val: avgRel },
      { label: 'Technical Accuracy', val: avgAcc },
      { label: 'Communication Clarity', val: avgCla },
      { label: 'Answer Completeness', val: avgCom }
    ].forEach(function (metric) {
      const box = createEl('div', 'eval-metric-box');
      const top = createEl('div', 'eval-metric-top');
      top.appendChild(createEl('span', '', metric.label));
      top.appendChild(createEl('span', 'text-gradient', metric.val + '%'));

      const track = createEl('div', 'mini-progress-track');
      const fill = createEl('div', 'mini-progress-fill');
      fill.style.width = metric.val + '%';
      track.appendChild(fill);

      box.appendChild(top);
      box.appendChild(track);
      catWrap.appendChild(box);
    });

    // Strengths & Weaknesses
    const strengths = [];
    const weaknesses = [];

    if (avgRel >= 70) strengths.push('Responses stayed focused on the core interview prompt.');
    else weaknesses.push('Directly address the primary question before adding background details.');

    if (avgAcc >= 70) strengths.push('Good usage of technical concepts and domain terminology.');
    else weaknesses.push('Incorporate deeper technical terminology, complexity, or implementation details.');

    if (avgCla >= 70) strengths.push('Clear, structured explanation flow.');
    else weaknesses.push('Organize answers into clear steps (Context → Approach → Outcome).');

    if (avgCom >= 70) strengths.push('Thorough answer depth across submitted prompts.');
    else weaknesses.push('Elaborate slightly further with concrete project examples or edge cases.');

    if (!strengths.length) strengths.push('Completed simulated interview practice under timed conditions.');
    if (!weaknesses.length) weaknesses.push('Continue refining concise 60–90 second delivery under pressure.');

    function populateList(elId, items) {
      const ul = document.getElementById(elId);
      ul.innerHTML = '';
      items.forEach(function (text) {
        ul.appendChild(createEl('li', '', text));
      });
    }

    populateList('reportStrengths', strengths);
    populateList('reportWeaknesses', weaknesses);

    const topicsSet = new Set();
    state.evaluations.forEach(function (item) {
      if (item.result.topicSuggestion) topicsSet.add(item.result.topicSuggestion);
    });
    populateList('reportTopics', Array.from(topicsSet));

    populateList('reportNextSteps', [
      'Review weak concepts inside Technical Preparation (' + state.config.role + ' topics).',
      'Solve 2–3 timed problems in the DSA & Coding Arena.',
      'Explore ' + state.config.company + ' hiring blueprints in Company Preparation.',
      'Retake a ' + state.config.difficulty + ' mock session using Voice Input to practice speaking fluency.'
    ]);
  }

  /**
   * Starts the interview session from Setup View.
   */
  function startInterview() {
    state.config.company = document.getElementById('setupCompany').value;
    state.config.role = document.getElementById('setupRole').value;
    state.config.type = document.getElementById('setupType').value;
    state.config.difficulty = document.getElementById('setupDifficulty').value;

    state.questions = buildInterviewQuestions(state.config);
    state.currentIndex = 0;
    state.isFollowUpActive = false;
    state.activeFollowUpPrompt = '';
    state.evaluations = [];

    document.getElementById('interviewerTitle').textContent =
      state.config.company + ' AI Interviewer';
    document.getElementById('interviewerSubtitle').textContent =
      state.config.role + ' \u2022 ' + state.config.type + ' Panel';
    document.getElementById('metaCompanyTag').textContent = state.config.company;
    document.getElementById('metaTypeTag').textContent = state.config.type;
    document.getElementById('metaDiffTag').textContent = state.config.difficulty;

    showView('interviewView');
    renderCurrentQuestion();
    startInterviewTimer();
  }

  /**
   * Wires up setup controls, interview controls, and report actions.
   */
  function initControls() {
    document.querySelectorAll('.duration-pill[data-duration]').forEach(function (pill) {
      pill.addEventListener('click', function () {
        document.querySelectorAll('.duration-pill').forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');
        state.config.durationMinutes = Number(pill.getAttribute('data-duration')) || 15;
      });
    });

    document.getElementById('startInterviewBtn').addEventListener('click', startInterview);
    document.getElementById('submitAnswerBtn').addEventListener('click', handleSubmitAnswer);
    document.getElementById('nextQuestionBtn').addEventListener('click', handleNextQuestion);
    document.getElementById('endInterviewEarlyBtn').addEventListener('click', finishInterview);

    document.getElementById('answerFollowUpBtn').addEventListener('click', function () {
      state.isFollowUpActive = true;
      renderCurrentQuestion();
    });

    document.getElementById('restartInterviewBtn').addEventListener('click', function () {
      showView('setupView');
    });
  }

  /**
   * Shared mobile sidebar drawer & logout redirect.
   */
  function initSidebar() {
    const sidebar = document.getElementById('dashboardSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
    const moduleButtons = document.querySelectorAll('.sidebar-link[data-module]');
    const logoutBtn = document.getElementById('logoutBtn');
    const showToast = window.HireReady.utils.showToast;

    function closeSidebar() {
      if (sidebar) sidebar.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    function openSidebar() {
      if (sidebar) sidebar.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openSidebar);
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeSidebar);
    if (backdrop) backdrop.addEventListener('click', closeSidebar);

    moduleButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        showToast(btn.getAttribute('data-module') + ' module will be built next!');
        closeSidebar();
      });
    });

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        showToast('Logging out...');
        setTimeout(function () {
          window.location.href = 'login.html';
        }, 700);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSidebar();
    initControls();
    initSpeechRecognition();
    window.HireReady.modules.mockInterview = true;
  });
})();
