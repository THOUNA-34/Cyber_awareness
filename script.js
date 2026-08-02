// ---------- module accordions ----------
document.querySelectorAll('.dossier-head').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var card = btn.closest('.dossier');
    var isOpen = card.getAttribute('data-open') === 'true';
    card.setAttribute('data-open', String(!isOpen));
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

// ---------- simulation data ----------
// isPhishing: true = this message is a phishing attempt
// flags: shown only after the user answers, explains the reasoning either way
var MESSAGES = [
  {
    sender: 'IT Support',
    email: 'it-support@company-verify-portal.com',
    subject: 'Action Required: Password Expires in 24 Hours',
    body: 'Your network password will expire in 24 hours. Failure to update it immediately will result in account suspension. Click below to verify your identity and reset your password now.',
    link: 'hxxp://company-verify-portal.com/reset?user=you',
    isPhishing: true,
    flags: [
      'The sender domain is "company-verify-portal.com" — not your real company domain.',
      'The message manufactures urgency ("24 hours," "immediately," "suspension").',
      'It asks you to click a link and enter credentials, which legitimate IT support never does by email.'
    ]
  },
  {
    sender: 'Priya Sharma (HR)',
    email: 'priya.sharma@ourcompany.com',
    subject: 'Reminder: Submit Timesheet by Friday',
    body: 'Hi team, just a reminder to get your timesheets in by end of day Friday so payroll can process on schedule. Reach out if you\'re missing access to the portal. Thanks!',
    link: null,
    isPhishing: false,
    flags: [
      'The sender address matches your real internal domain.',
      'There\'s no urgency, no link to click, and no request for credentials.',
      'The tone and content match a routine, expected internal reminder.'
    ]
  },
  {
    sender: 'Amazon',
    email: 'account-alert@amaz0n-secure.com',
    subject: 'Your order could not be delivered',
    body: 'We attempted to deliver your recent order but were unable to confirm your payment details. Please confirm your billing information within 12 hours to avoid cancellation.',
    link: 'hxxp://amaz0n-secure.com/confirm-billing',
    isPhishing: true,
    flags: [
      'The domain uses a zero in place of an "o" — "amaz0n-secure.com," not amazon.com.',
      'It pressures you with a short deadline to avoid careful reading.',
      'It asks you to "confirm payment details" through an email link, a classic credential-harvesting move.'
    ]
  },
  {
    sender: 'GitHub',
    email: 'notifications@github.com',
    subject: 'New comment on your pull request',
    body: 'A team member left a comment on pull request #142 in your repository. View the conversation in your dashboard when you have a moment.',
    link: 'https://github.com/notifications',
    isPhishing: false,
    flags: [
      'The domain is the genuine github.com.',
      'The content is exactly what you\'d expect from an active project — no pressure, no odd request.',
      'The link points to the real notifications page, not a lookalike domain.'
    ]
  },
  {
    sender: 'Rajesh Kumar (CEO)',
    email: 'ceo.rajeshkumar@gmail.com',
    subject: 'Urgent - need you to purchase gift cards',
    body: 'I\'m tied up in back-to-back meetings and need a favor. Can you pick up five $200 gift cards for a client appreciation gift? Send me the codes as soon as you have them, I\'ll explain the expense later. Keep this between us for now.',
    link: null,
    isPhishing: true,
    flags: [
      'A real executive doesn\'t email from a personal Gmail address for company business.',
      'The request is unusual, urgent, and asks you to keep it quiet — a classic pressure tactic.',
      'Gift card codes are untraceable, which is exactly why this scam always asks for them.'
    ]
  },
  {
    sender: 'Google',
    email: 'no-reply@accounts.google.com',
    subject: 'Security alert: New sign-in from Windows device',
    body: 'We noticed a new sign-in to your Google Account on a Windows device. If this was you, no action is needed. If not, we recommend reviewing your recent activity.',
    link: 'https://myaccount.google.com/notifications',
    isPhishing: false,
    flags: [
      'The domain is the genuine accounts.google.com.',
      'The tone is calm and informational, not demanding — it explains what happened and offers a choice.',
      'It never asks you to enter a password inside the email itself.'
    ]
  },
  {
    sender: 'Microsoft 365',
    email: 'security@0365-microsoft-support.net',
    subject: 'Your mailbox is almost full',
    body: 'Your mailbox has reached 98% of its storage limit. Emails may stop sending or receiving. Log in now to upgrade your storage and avoid disruption.',
    link: 'hxxp://0365-microsoft-support.net/upgrade-login',
    isPhishing: true,
    flags: [
      'The domain "0365-microsoft-support.net" is not a Microsoft domain.',
      'It threatens disruption to your work to push you into clicking quickly.',
      'It routes you to a login page outside any real Microsoft domain — designed to harvest your password.'
    ]
  },
  {
    sender: 'Ananya Rao (Team Lead)',
    email: 'ananya.rao@ourcompany.com',
    subject: 'Lunch and learn - Friday 1pm',
    body: 'Hey! We\'re doing an informal lunch and learn on the new design system this Friday at 1pm in the 4th floor kitchen. No prep needed, just bring your appetite. Hope to see you there.',
    link: null,
    isPhishing: false,
    flags: [
      'The sender matches your real internal domain and a name you\'d recognize.',
      'The content is low-stakes and casual — nothing is being demanded of you.',
      'There\'s no link, no attachment, and no request for information.'
    ]
  }
];

// ---------- state ----------
var current = 0;
var answers = []; // { userSaidPhishing: bool, correct: bool }

var simStart = document.getElementById('simStart');
var simRunner = document.getElementById('simRunner');
var simResults = document.getElementById('simResults');
var startBtn = document.getElementById('startSimBtn');
var inboxList = document.getElementById('inboxList');
var inboxReader = document.getElementById('inboxReader');
var progressFill = document.getElementById('progressFill');
var progressLabel = document.getElementById('progressLabel');
var retryBtn = document.getElementById('retryBtn');

startBtn.addEventListener('click', function () {
  simStart.hidden = true;
  simRunner.hidden = false;
  current = 0;
  answers = [];
  renderInboxList();
  renderReader();
});

retryBtn.addEventListener('click', function () {
  simResults.hidden = true;
  simStart.hidden = false;
  current = 0;
  answers = [];
});

function renderInboxList() {
  inboxList.innerHTML = '';
  MESSAGES.forEach(function (msg, i) {
    var item = document.createElement('div');
    item.className = 'inbox-item';
    if (i === current) item.classList.add('is-current');
    var answered = answers[i];
    if (answered) item.classList.add('is-done');

    var top = document.createElement('div');
    top.className = 'inbox-item-top';
    var senderSpan = document.createElement('span');
    senderSpan.textContent = msg.sender;
    top.appendChild(senderSpan);

    if (answered) {
      var verdict = document.createElement('span');
      verdict.className = 'inbox-item-verdict ' + (answered.correct ? 'correct' : 'incorrect');
      verdict.textContent = answered.correct ? 'CORRECT' : 'MISSED';
      top.appendChild(verdict);
    }

    var subject = document.createElement('div');
    subject.className = 'inbox-item-subject';
    subject.textContent = msg.subject;

    item.appendChild(top);
    item.appendChild(subject);
    inboxList.appendChild(item);
  });

  progressFill.style.width = (((current) / MESSAGES.length) * 100) + '%';
  progressLabel.textContent = 'Message ' + Math.min(current + 1, MESSAGES.length) + ' of ' + MESSAGES.length;
}

function renderReader() {
  var msg = MESSAGES[current];
  inboxReader.innerHTML = '';

  var meta = document.createElement('div');
  meta.className = 'reader-meta';
  meta.textContent = 'From: ' + msg.sender + ' <' + msg.email + '>';

  var subject = document.createElement('h3');
  subject.className = 'reader-subject';
  subject.textContent = msg.subject;

  var body = document.createElement('p');
  body.className = 'reader-body';
  body.textContent = msg.body;

  inboxReader.appendChild(meta);
  inboxReader.appendChild(subject);
  inboxReader.appendChild(body);

  if (msg.link) {
    var link = document.createElement('div');
    link.className = 'reader-link';
    link.textContent = '\uD83D\uDD17 ' + msg.link;
    inboxReader.appendChild(link);
  }

  var actions = document.createElement('div');
  actions.className = 'reader-actions';

  var flagBtn = document.createElement('button');
  flagBtn.className = 'btn btn-flag';
  flagBtn.textContent = 'Flag as Phishing';

  var safeBtn = document.createElement('button');
  safeBtn.className = 'btn btn-safe';
  safeBtn.textContent = 'Mark as Safe';

  flagBtn.addEventListener('click', function () { answer(true); });
  safeBtn.addEventListener('click', function () { answer(false); });

  actions.appendChild(flagBtn);
  actions.appendChild(safeBtn);
  inboxReader.appendChild(actions);
}

function answer(userSaidPhishing) {
  var msg = MESSAGES[current];
  var correct = userSaidPhishing === msg.isPhishing;
  answers[current] = { userSaidPhishing: userSaidPhishing, correct: correct };

  renderInboxList();
  showFeedback(msg, correct);
}

function showFeedback(msg, correct) {
  // disable the decision buttons once answered
  var actionButtons = inboxReader.querySelectorAll('.reader-actions button');
  actionButtons.forEach(function (b) { b.disabled = true; });

  var feedback = document.createElement('div');
  feedback.className = 'reader-feedback ' + (correct ? 'correct' : 'incorrect');

  var title = document.createElement('span');
  title.className = 'reader-feedback-title';
  var verdictWord = msg.isPhishing ? 'THIS WAS PHISHING' : 'THIS WAS LEGITIMATE';
  title.textContent = (correct ? 'CORRECT — ' : 'MISSED — ') + verdictWord;

  var list = document.createElement('ul');
  list.style.margin = '0';
  list.style.paddingLeft = '1.1rem';
  msg.flags.forEach(function (f) {
    var li = document.createElement('li');
    li.style.marginBottom = '0.35rem';
    li.textContent = f;
    list.appendChild(li);
  });

  feedback.appendChild(title);
  feedback.appendChild(list);
  inboxReader.appendChild(feedback);

  var nextBtn = document.createElement('button');
  nextBtn.className = 'btn btn-primary reader-next';
  nextBtn.textContent = (current === MESSAGES.length - 1) ? 'See Results' : 'Next Message';
  nextBtn.addEventListener('click', function () {
    if (current === MESSAGES.length - 1) {
      showResults();
    } else {
      current += 1;
      renderInboxList();
      renderReader();
    }
  });
  inboxReader.appendChild(nextBtn);
}

function showResults() {
  simRunner.hidden = true;
  simResults.hidden = false;

  var score = answers.filter(function (a) { return a.correct; }).length;
  document.getElementById('resultsScore').textContent = score + '/' + MESSAGES.length;

  var verdict = document.getElementById('resultsVerdict');
  if (score === MESSAGES.length) {
    verdict.textContent = 'A clean sweep. That instinct to check the domain and slow down under pressure is exactly the habit this program is built around.';
  } else if (score >= MESSAGES.length - 2) {
    verdict.textContent = 'Strong result. Review the messages marked below — the pattern that got past you is worth remembering for next time.';
  } else {
    verdict.textContent = 'This is exactly why the training exists. Every miss below comes with the specific tell that would have caught it — worth a second look.';
  }

  var table = document.getElementById('resultsTable');
  table.innerHTML = '';
  MESSAGES.forEach(function (msg, i) {
    var row = document.createElement('div');
    row.className = 'results-row ' + (answers[i].correct ? 'hit' : 'miss');

    var subject = document.createElement('span');
    subject.className = 'results-row-subject';
    subject.textContent = msg.subject;

    var tag = document.createElement('span');
    tag.className = 'results-row-tag';
    tag.textContent = (msg.isPhishing ? 'PHISHING' : 'LEGITIMATE') + ' \u2014 ' + (answers[i].correct ? 'correct' : 'missed');

    row.appendChild(subject);
    row.appendChild(tag);
    table.appendChild(row);
  });
}
