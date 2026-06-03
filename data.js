// Dataset, templates, evaluation metrics, and mock data for the AI platform
window.mockData = {
  // Pre-configured email templates for user testing
  templates: [
    {
      id: "phish-bank",
      title: "🚨 Phishing: Urgent Bank Verification",
      subject: "URGENT: Unauthorized login attempt detected on your bank account",
      body: "Dear Customer,\n\nWe detected a suspicious login attempt to your online bank account from IP address 192.168.1.105 at 10:23 AM. For your security, your account has been temporarily suspended.\n\nTo restore access and verify your identity, you must click the link below and update your credentials immediately:\n\nhttp://security-chase-update-verification.tempurl-secure.com/login\n\nIf you do not update your account within 24 hours, your access will be permanently locked.\n\nSincerely,\nSecurity Operations Center"
    },
    {
      id: "spam-bitcoin",
      title: "💰 Spam: Crypto Investment Offer",
      subject: "Guaranteed passive income! Earn $5,000 every single day with Bitcoin",
      body: "Hey Friend,\n\nDo you want to get rich quick? This is a 100% guaranteed way to make over $5,000 a day from home using our secret automated AI Bitcoin trading method! \n\nNo experience needed! Click the link below to get started for FREE and claim your $250 registration bonus right now. This cheap and limited offer won't last long, so act now!\n\n👉 http://www.get-rich-now-fast-crypto-bonus.net/signup\n\nRegards,\nBitcoin Millionaires Team"
    },
    {
      id: "legit-work",
      title: "💼 Legitimate: Work Meeting Sync",
      subject: "Sprint planning and weekly status update",
      body: "Hi team,\n\nI hope you are all having a productive week. Just a quick reminder that our sprint planning meeting is scheduled for tomorrow morning at 10:00 AM in Conference Room B.\n\nPlease review the attached slide deck and update your project tasks in Jira before the meeting. We will discuss the Q3 roadmap, current engineering metrics, and resource allocation.\n\nLet me know if you have any questions or items to add to the agenda.\n\nBest regards,\nSarah Jenkins\nDirector of Project Management"
    },
    {
      id: "phish-netflix",
      title: "🎬 Phishing: Account Suspended",
      subject: "Your Netflix subscription has been suspended - Update billing info",
      body: "Dear Member,\n\nWe were unable to process your monthly membership payment. As a result, your subscription has been suspended. To keep watching your favorite shows, please update your billing details on our secure portal:\n\nhttps://netflix-billing-update-portal-auth.com/renew\n\nIf you do not update your payment details, your subscription will be canceled.\n\nThank you,\nNetflix Customer Support"
    },
    {
      id: "spam-pills",
      title: "💊 Spam: Cheap Pharmacy",
      subject: "Buy cheap prescription pills online - 80% discount today!",
      body: "Get premium quality pills online without a prescription! We offer cheap prices on Cialis, Viagra, and other medications with fast worldwide shipping. \n\nDon't pay full price at local pharmacies when you can buy online and save 80% today! Free delivery on orders over $50. Click here to shop now:\n\nhttp://best-pharmacy-deal-discount-pills.biz"
    }
  ],

  // Vocabulary weights for the local rule-based Naive Bayes-like ML inference engine
  // Positive values indicate spam/phishing affinity, negative values indicate legitimate
  vocabulary: {
    // Phishing indicator words
    "urgent": 8.5,
    "immediately": 7.8,
    "verify": 9.2,
    "suspend": 8.0,
    "suspicious": 6.5,
    "unauthorized": 7.2,
    "login": 6.8,
    "credentials": 7.5,
    "password": 7.0,
    "security": 4.5,
    "bank": 5.2,
    "chase": 6.0,
    "paypal": 6.2,
    "netflix": 5.0,
    "locked": 6.4,
    "action": 4.8,
    "required": 4.2,
    "billing": 5.5,
    "payment": 4.0,
    "restore": 5.0,
    "restricted": 6.0,
    
    // Spam indicator words
    "guaranteed": 8.0,
    "free": 7.2,
    "earn": 7.5,
    "rich": 8.2,
    "money": 6.0,
    "cash": 6.5,
    "bitcoin": 7.0,
    "crypto": 6.8,
    "pills": 9.0,
    "viagra": 9.5,
    "cialis": 9.5,
    "cheap": 7.0,
    "discount": 6.2,
    "bonus": 7.4,
    "winner": 8.5,
    "prize": 8.2,
    "million": 7.8,
    "buy": 4.5,
    "shop": 4.2,
    "offer": 5.0,
    "limited": 5.5,
    "dollars": 6.0,
    "gift": 6.2,
    "investment": 5.0,
    
    // Legitimate indicators
    "meeting": -6.5,
    "planning": -5.5,
    "sprint": -7.0,
    "scheduled": -5.0,
    "agenda": -6.2,
    "roadblock": -5.8,
    "jira": -7.5,
    "project": -5.0,
    "attached": -4.2,
    "review": -4.0,
    "status": -4.5,
    "roadmap": -6.0,
    "engineering": -5.5,
    "allocation": -4.8,
    "team": -3.5,
    "colleagues": -4.0,
    "resume": -5.2,
    "interview": -5.5,
    "discussion": -3.8,
    "regards": -3.0,
    "sincerely": -1.5, // neutral-ish but slight legit weight
    "thanks": -2.0,
    "appointment": -4.5,
    "feedback": -4.0
  },

  // Sample records for the Dataset Explorer
  dataset: [
    { id: 101, subject: "Urgent Action Required: Verify your security details", category: "Phishing", date: "2026-06-03", length: 342, urls: 1, upperRatio: 0.12 },
    { id: 102, subject: "Weekly Engineering Status & Standup Notes", category: "Legitimate", date: "2026-06-02", length: 512, urls: 0, upperRatio: 0.04 },
    { id: 103, subject: "Claim your free Bitcoin bonus worth $250 today!", category: "Spam", date: "2026-06-02", length: 280, urls: 1, upperRatio: 0.18 },
    { id: 104, subject: "Netflix payment failed - Update credit card info", category: "Phishing", date: "2026-06-02", length: 410, urls: 1, upperRatio: 0.06 },
    { id: 105, subject: "Buy high quality Cialis/Viagra online - Save big!", category: "Spam", date: "2026-06-01", length: 195, urls: 1, upperRatio: 0.15 },
    { id: 106, subject: "Q3 Product Roadmap Review & Slide Deck", category: "Legitimate", date: "2026-06-01", length: 820, urls: 2, upperRatio: 0.03 },
    { id: 107, subject: "Your PayPal account has been restricted - Login now", category: "Phishing", date: "2026-06-01", length: 395, urls: 1, upperRatio: 0.08 },
    { id: 108, subject: "Get 90% off all designer replica watches", category: "Spam", date: "2026-05-31", length: 220, urls: 1, upperRatio: 0.22 },
    { id: 109, subject: "Candidate resume review for Frontend Developer position", category: "Legitimate", date: "2026-05-31", length: 650, urls: 1, upperRatio: 0.05 },
    { id: 110, subject: "Amazon: Unauthorized package shipment alert", category: "Phishing", date: "2026-05-30", length: 315, urls: 1, upperRatio: 0.07 },
    { id: 111, subject: "Fwd: Interview schedule - Ashutosh Kumar", category: "Legitimate", date: "2026-05-30", length: 480, urls: 0, upperRatio: 0.04 },
    { id: 112, subject: "Earn passive income working from your bedroom!", category: "Spam", date: "2026-05-29", length: 350, urls: 2, upperRatio: 0.14 },
    { id: 113, subject: "Bank Security Alert: Pin code reset requested", category: "Phishing", date: "2026-05-29", length: 290, urls: 1, upperRatio: 0.09 },
    { id: 114, subject: "Final proposal document and cost sheet for client sign-off", category: "Legitimate", date: "2026-05-28", length: 940, urls: 0, upperRatio: 0.02 },
    { id: 115, subject: "Winner announcement! Your email won a cash jackpot", category: "Spam", date: "2026-05-28", length: 410, urls: 1, upperRatio: 0.25 },
    { id: 116, subject: "Update your Netflix password - suspicious activity", category: "Phishing", date: "2026-05-27", length: 380, urls: 1, upperRatio: 0.05 },
    { id: 117, subject: "Discussion on API design and microservice architecture", category: "Legitimate", date: "2026-05-27", length: 730, urls: 1, upperRatio: 0.06 },
    { id: 118, subject: "Exclusive clearance sale on premium weight loss pills", category: "Spam", date: "2026-05-26", length: 180, urls: 1, upperRatio: 0.16 },
    { id: 119, subject: "Suspicious wire transfer confirmation request", category: "Phishing", date: "2026-05-26", length: 460, urls: 2, upperRatio: 0.07 },
    { id: 120, subject: "Vacation approval request - HR department", category: "Legitimate", date: "2026-05-25", length: 240, urls: 0, upperRatio: 0.03 }
  ],

  // Model comparison metrics
  modelComparison: [
    { name: "RoBERTa-CyberSecurity (Active)", accuracy: 0.984, precision: 0.985, recall: 0.983, f1: 0.984, latency: "45ms" },
    { name: "Support Vector Machine (SVM)", accuracy: 0.925, precision: 0.912, recall: 0.938, f1: 0.925, latency: "4ms" },
    { name: "Random Forest", accuracy: 0.941, precision: 0.952, recall: 0.930, f1: 0.941, latency: "12ms" },
    { name: "Multinomial Naive Bayes", accuracy: 0.887, precision: 0.845, recall: 0.942, f1: 0.891, latency: "1ms" }
  ],

  // Confusion matrix layout data
  confusionMatrix: {
    labels: ["Legitimate (Actual)", "Spam (Actual)", "Phishing (Actual)"],
    matrix: [
      [715, 6, 2],    // Actual Legitimate classified as [Legit, Spam, Phish]
      [5, 401, 6],    // Actual Spam classified as [Legit, Spam, Phish]
      [4, 8, 273]     // Actual Phishing classified as [Legit, Spam, Phish]
    ]
  },

  // ROC Curve coordinates for the active model and baselines
  rocCurve: {
    active: [
      { x: 0.00, y: 0.00 },
      { x: 0.01, y: 0.85 },
      { x: 0.02, y: 0.95 },
      { x: 0.05, y: 0.98 },
      { x: 0.10, y: 0.99 },
      { x: 0.20, y: 1.00 },
      { x: 1.00, y: 1.00 }
    ],
    baseline: [
      { x: 0.00, y: 0.00 },
      { x: 0.10, y: 0.60 },
      { x: 0.20, y: 0.78 },
      { x: 0.40, y: 0.88 },
      { x: 0.60, y: 0.93 },
      { x: 0.80, y: 0.97 },
      { x: 1.00, y: 1.00 }
    ]
  },

  // NLP pipeline details
  pipelineSteps: [
    {
      id: "raw",
      title: "1. Raw Input Processing",
      desc: "Cleanses raw input email structure, extracts header details, separates Subject from Body, and parses content types (MIME, HTML, Text)."
    },
    {
      id: "tokenization",
      title: "2. NLP Tokenization",
      desc: "Splits strings of text into individual units (tokens) such as words, punctuation, and emojis. Handles special symbols like currency signs ($) and emails."
    },
    {
      id: "cleaning",
      title: "3. Stopword & Noise Filtering",
      desc: "Removes common grammatical words (e.g. 'the', 'is', 'at') that do not carry semantic classification weights, along with HTML tags and redundant spacing."
    },
    {
      id: "lemmatization",
      title: "4. Lemmatization",
      desc: "Reduces inflected words to their dictionary root form (e.g., 'suspended' -> 'suspend', 'earning' -> 'earn') to standardize terms for vocabulary matching."
    },
    {
      id: "tfidf",
      title: "5. TF-IDF & URL Extraction",
      desc: "Calculates Term Frequency-Inverse Document Frequency weightings. Concurrently scans and extracts hyperlink protocols, subdomains, and hostname metrics."
    },
    {
      id: "inference",
      title: "6. RoBERTa Classifier Model",
      desc: "Pipes the numeric feature tensor and text tokens into our fine-tuned transformer model (RoBERTa) to calculate logit probabilities for each category."
    },
    {
      id: "explainable",
      title: "7. SHAP Explainable AI",
      desc: "Evaluates the local impact of individual tokens on the prediction. Generates contribution weights to visually highlight threat keywords in the UI."
    }
  ]
};
