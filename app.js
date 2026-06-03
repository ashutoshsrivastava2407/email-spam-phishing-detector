// SentinelAI Platform Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    activePage: "dashboard-page",
    totalAnalyzed: 1420,
    spamDetected: 412,
    phishingDetected: 285,
    legitimateCount: 723,
    
    // Dataset Explorer Pagination
    explorer: {
      currentPage: 1,
      itemsPerPage: 8,
      searchQuery: "",
      filterClass: "ALL",
      filteredData: []
    },
    
    // Dynamic Analysis Feed
    feed: [
      { id: 124, subject: "Suspicious online login code verify credentials", category: "Phishing", date: "Just now", threatScore: 84, confidenceScore: 96.5 },
      { id: 123, subject: "Get 90% off replica Rolex watches with free bonus offer", category: "Spam", date: "12 mins ago", threatScore: 75, confidenceScore: 92.0 },
      { id: 122, subject: "Weekly engineering project alignment meeting details", category: "Legitimate", date: "1 hr ago", threatScore: 3, confidenceScore: 98.8 },
      { id: 121, subject: "Urgent Netflix credit card billing suspension warning", category: "Phishing", date: "3 hrs ago", threatScore: 90, confidenceScore: 98.2 }
    ]
  };

  // DOM Elements cache
  const elements = {
    navLinks: document.querySelectorAll(".nav-link"),
    pages: document.querySelectorAll(".page"),
    pageTitle: document.getElementById("page-title"),
    
    // Stats cards
    statTotal: document.getElementById("stat-total"),
    statSpam: document.getElementById("stat-spam"),
    statPhish: document.getElementById("stat-phish"),
    
    // Email Analyzer Elements
    templateSelect: document.getElementById("template-select"),
    analyzerSubject: document.getElementById("analyzer-subject"),
    analyzerBody: document.getElementById("analyzer-body"),
    btnAnalyze: document.getElementById("btn-analyze"),
    analyzerLoader: document.getElementById("analyzer-loader"),
    analyzerOutput: document.getElementById("analyzer-output"),
    analyzerPlaceholder: document.getElementById("analyzer-placeholder"),
    analyzerResults: document.getElementById("analyzer-results"),
    
    verdictBanner: document.getElementById("verdict-banner"),
    verdictValue: document.getElementById("verdict-value"),
    verdictIcon: document.getElementById("verdict-icon"),
    
    confidenceNum: document.getElementById("confidence-num"),
    confidenceBar: document.getElementById("confidence-bar"),
    threatNum: document.getElementById("threat-num"),
    threatBar: document.getElementById("threat-bar"),
    
    xaiHighlightedBody: document.getElementById("xai-highlighted-body"),
    urlRepStatus: document.getElementById("url-rep-status"),
    senderRepStatus: document.getElementById("sender-rep-status"),
    
    // Insights elements
    pipelineStepsWrapper: document.getElementById("pipeline-steps-wrapper"),
    pipelineDetailTitle: document.getElementById("pipeline-detail-title"),
    pipelineDetailDesc: document.getElementById("pipeline-detail-desc"),
    pipelineDetailIcon: document.getElementById("pipeline-detail-icon"),
    featureBarsContainer: document.getElementById("feature-bars-container"),
    wordCloudWrapper: document.getElementById("word-cloud-wrapper"),
    
    // Dataset Explorer
    datasetTableBody: document.getElementById("dataset-table-body"),
    explorerSearch: document.getElementById("explorer-search"),
    explorerFilterClass: document.getElementById("explorer-filter-class"),
    explorerShowingText: document.getElementById("explorer-showing-text"),
    currentPageNum: document.getElementById("current-page-num"),
    totalPageNum: document.getElementById("total-page-num"),
    btnPrevPage: document.getElementById("btn-prev-page"),
    btnNextPage: document.getElementById("btn-next-page"),
    
    // Modal
    inspectModal: document.getElementById("inspect-modal"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    modalId: document.getElementById("modal-id"),
    modalCategory: document.getElementById("modal-category"),
    modalSubject: document.getElementById("modal-subject"),
    modalDate: document.getElementById("modal-date"),
    modalFeatLen: document.getElementById("modal-feat-len"),
    modalFeatUrls: document.getElementById("modal-feat-urls"),
    modalFeatCaps: document.getElementById("modal-feat-caps"),
    modalBodyContent: document.getElementById("modal-body-content")
  };

  // Initialize Lucide Icons
  lucide.createIcons();

  // Initialize App Modules
  initNavigation();
  initCharts();
  initAnalyzer();
  initInsights();
  initDatasetExplorer();
  updateStatsDisplay();
  renderDashboardFeed();

  // ==========================================
  // NAVIGATION (SPA Routing)
  // ==========================================
  function initNavigation() {
    elements.navLinks.forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetPage = link.getAttribute("data-target");
        switchPage(targetPage);
      });
    });
  }

  function switchPage(pageId) {
    state.activePage = pageId;
    
    // Update active nav links
    elements.navLinks.forEach(link => {
      if (link.getAttribute("data-target") === pageId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Toggle pages visibility
    elements.pages.forEach(page => {
      if (page.id === pageId) {
        page.classList.add("active");
      } else {
        page.classList.remove("active");
      }
    });

    // Update Top header Title text
    const targetLink = document.querySelector(`.nav-link[data-target="${pageId}"]`);
    const pageLabel = targetLink ? targetLink.querySelector("span").textContent : "Dashboard";
    elements.pageTitle.textContent = pageLabel;

    // Trigger visual refits/animations when pages are loaded
    if (pageId === "insights-page") {
      animateFeatureBars();
    }
  }

  // ==========================================
  // METRICS STATS HELPER
  // ==========================================
  function updateStatsDisplay() {
    elements.statTotal.textContent = state.totalAnalyzed.toLocaleString();
    elements.statSpam.textContent = state.spamDetected.toLocaleString();
    elements.statPhish.textContent = state.phishingDetected.toLocaleString();
  }

  // ==========================================
  // CHARTS INTEGRATION (Chart.js)
  // ==========================================
  let trendChartInstance = null;
  let categoryChartInstance = null;
  let rocChartInstance = null;

  function initCharts() {
    // 1. Dashboard Trend Chart
    const trendCtx = document.getElementById("trendChart").getContext("2d");
    const trendGradSpam = trendCtx.createLinearGradient(0, 0, 0, 300);
    trendGradSpam.addColorStop(0, "rgba(245, 158, 11, 0.35)");
    trendGradSpam.addColorStop(1, "rgba(245, 158, 11, 0.0)");

    const trendGradPhish = trendCtx.createLinearGradient(0, 0, 0, 300);
    trendGradPhish.addColorStop(0, "rgba(239, 68, 68, 0.35)");
    trendGradPhish.addColorStop(1, "rgba(239, 68, 68, 0.0)");

    trendChartInstance = new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: ["May 21", "May 22", "May 23", "May 24", "May 25", "May 26", "May 27", "May 28", "May 29", "May 30", "May 31", "Jun 01", "Jun 02", "Jun 03"],
        datasets: [
          {
            label: "Spam Detected",
            data: [24, 28, 22, 31, 35, 29, 26, 33, 40, 37, 30, 34, 38, 41],
            borderColor: "#F59E0B",
            backgroundColor: trendGradSpam,
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointBackgroundColor: "#F59E0B",
            pointHoverRadius: 6
          },
          {
            label: "Phishing Blocked",
            data: [15, 12, 19, 14, 18, 25, 21, 24, 20, 28, 22, 18, 26, 23],
            borderColor: "#EF4444",
            backgroundColor: trendGradPhish,
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointBackgroundColor: "#EF4444",
            pointHoverRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: "#94A3B8", font: { family: "Inter", size: 12 } }
          },
          tooltip: {
            backgroundColor: "#1E293B",
            titleColor: "#F8FAFC",
            bodyColor: "#94A3B8",
            borderColor: "#334155",
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: { color: "rgba(51, 65, 85, 0.2)" },
            ticks: { color: "#64748B" }
          },
          y: {
            grid: { color: "rgba(51, 65, 85, 0.2)" },
            ticks: { color: "#64748B" }
          }
        }
      }
    });

    // 2. Dashboard Category Doughnut Chart
    const categoryCtx = document.getElementById("categoryChart").getContext("2d");
    categoryChartInstance = new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: ["Legitimate", "Spam", "Phishing"],
        datasets: [{
          data: [state.legitimateCount, state.spamDetected, state.phishingDetected],
          backgroundColor: ["#22C55E", "#F59E0B", "#EF4444"],
          borderColor: "#1E293B",
          borderWidth: 2,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: "#94A3B8", boxWidth: 12, padding: 16 }
          }
        },
        cutout: "70%"
      }
    });

    // 3. Evaluation Page: ROC Curve
    const rocCtx = document.getElementById("rocChart").getContext("2d");
    rocChartInstance = new Chart(rocCtx, {
      type: 'line',
      data: {
        datasets: [
          {
            label: "RoBERTa-CyberSecurity (AUC = 0.992)",
            data: window.mockData.rocCurve.active,
            borderColor: "#8B5CF6",
            borderWidth: 3,
            fill: false,
            tension: 0.1,
            pointRadius: 4,
            pointBackgroundColor: "#8B5CF6"
          },
          {
            label: "Baseline Naive Bayes (AUC = 0.894)",
            data: window.mockData.rocCurve.baseline,
            borderColor: "#3B82F6",
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            tension: 0.1,
            pointRadius: 3,
            pointBackgroundColor: "#3B82F6"
          },
          {
            label: "Random Guess (AUC = 0.500)",
            data: [{x:0, y:0}, {x:1, y:1}],
            borderColor: "#64748B",
            borderWidth: 1.5,
            borderDash: [8, 4],
            fill: false,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: "#94A3B8", font: { size: 11 } }
          }
        },
        scales: {
          x: {
            type: 'linear',
            position: 'bottom',
            title: { display: true, text: "False Positive Rate (FPR)", color: "#94A3B8" },
            grid: { color: "rgba(51, 65, 85, 0.2)" },
            ticks: { color: "#64748B" },
            min: 0,
            max: 1
          },
          y: {
            title: { display: true, text: "True Positive Rate (TPR)", color: "#94A3B8" },
            grid: { color: "rgba(51, 65, 85, 0.2)" },
            ticks: { color: "#64748B" },
            min: 0,
            max: 1
          }
        }
      }
    });

    // Populate comparison table in evaluation page
    const compTable = document.getElementById("comparison-table").querySelector("tbody");
    compTable.innerHTML = window.mockData.modelComparison.map(row => {
      return `
        <tr>
          <td style="font-weight:600; color:var(--text-primary);">${row.name}</td>
          <td>${(row.accuracy * 100).toFixed(1)}%</td>
          <td>${(row.precision * 100).toFixed(1)}%</td>
          <td>${(row.recall * 100).toFixed(1)}%</td>
          <td style="font-weight:600; color:${row.name.includes("Active") ? "var(--success)" : "var(--text-secondary)"};">${(row.f1 * 100).toFixed(1)}%</td>
          <td style="font-family:var(--font-mono); font-size:12px; color:var(--text-muted);">${row.latency}</td>
        </tr>
      `;
    }).join("");
  }

  // Update Category Chart slices
  function updateCategoryChart() {
    if (categoryChartInstance) {
      categoryChartInstance.data.datasets[0].data = [state.legitimateCount, state.spamDetected, state.phishingDetected];
      categoryChartInstance.update();
    }
  }

  // ==========================================
  // EMAIL ANALYZER LOGIC
  // ==========================================
  function initAnalyzer() {
    // Populate templates dropdown select
    window.mockData.templates.forEach(t => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.title;
      elements.templateSelect.appendChild(opt);
    });

    // Dropdown change event
    elements.templateSelect.addEventListener("change", (e) => {
      const selected = window.mockData.templates.find(t => t.id === e.target.value);
      if (selected) {
        elements.analyzerSubject.value = selected.subject;
        elements.analyzerBody.value = selected.body;
      }
    });

    // Analyze Click Event
    elements.btnAnalyze.addEventListener("click", () => {
      const subject = elements.analyzerSubject.value.trim();
      const body = elements.analyzerBody.value.trim();
      
      if (!subject || !body) {
        alert("Please provide both an Email Subject and Email Body to execute AI classification.");
        return;
      }

      runAIInference(subject, body);
    });
  }

  function runAIInference(subject, body) {
    // Show Loader State
    elements.btnAnalyze.disabled = true;
    elements.analyzerPlaceholder.style.display = "none";
    elements.analyzerResults.style.display = "none";
    elements.analyzerLoader.style.display = "flex";

    // Simulate Network Latency + Model computation (800ms)
    setTimeout(() => {
      const analysis = calculateInferenceMetrics(subject, body);
      displayAnalysisResults(analysis);
      
      // Update global states
      state.totalAnalyzed += 1;
      if (analysis.category === "Phishing") {
        state.phishingDetected += 1;
      } else if (analysis.category === "Spam") {
        state.spamDetected += 1;
      } else {
        state.legitimateCount += 1;
      }

      // Prepend to feed
      const newFeedItem = {
        id: Math.floor(Math.random() * 900) + 200,
        subject: subject.length > 50 ? subject.substring(0, 50) + "..." : subject,
        category: analysis.category,
        date: "Just now",
        threatScore: analysis.threatScore,
        confidenceScore: parseFloat(analysis.confidenceScore.toFixed(1))
      };
      state.feed.unshift(newFeedItem);
      if (state.feed.length > 6) state.feed.pop();

      // Refresh elements
      updateStatsDisplay();
      updateCategoryChart();
      renderDashboardFeed();

      // UI elements reset
      elements.btnAnalyze.disabled = false;
      elements.analyzerLoader.style.display = "none";
      elements.analyzerResults.style.display = "flex";
    }, 900);
  }

  // Model weight heuristic calculations
  function calculateInferenceMetrics(subject, body) {
    const textToAnalyze = (subject + " " + body).toLowerCase();
    const words = textToAnalyze.split(/[^a-zA-Z]+/);

    let phishScore = 0;
    let spamScore = 0;
    let legitScore = 0;

    // Vocab matching counts
    words.forEach(w => {
      if (window.mockData.vocabulary[w] !== undefined) {
        const weight = window.mockData.vocabulary[w];
        if (weight > 5.5) {
          phishScore += weight;
        } else if (weight > 0) {
          spamScore += weight;
        } else {
          legitScore += Math.abs(weight);
        }
      }
    });

    // Check additional heuristics
    // 1. Phishing URLs (regex match)
    const urlRegex = /https?:\/\/[^\s]+/gi;
    const urls = body.match(urlRegex) || [];
    const hasUrls = urls.length > 0;
    let urlRepGrade = "Safe: No URLs found";
    let urlIsPhish = false;

    if (hasUrls) {
      phishScore += urls.length * 4;
      urlRepGrade = "Legitimate domains detected";
      urls.forEach(url => {
        // Suspected phishing words in domain name
        const lowerUrl = url.toLowerCase();
        if (lowerUrl.includes("update") || lowerUrl.includes("security") || lowerUrl.includes("verify") || lowerUrl.includes("login") || lowerUrl.includes("secure") || lowerUrl.includes("tempurl")) {
          phishScore += 6;
          urlIsPhish = true;
        }
      });
      if (urlIsPhish) {
        urlRepGrade = "SUSPICIOUS: Unverified landing protocol domains";
      }
    }

    // 2. Urgent Caps in Subject
    const capsCount = (subject.match(/[A-Z]/g) || []).length;
    const capsRatio = capsCount / (subject.length || 1);
    if (capsRatio > 0.3) {
      spamScore += 5;
      phishScore += 2;
    }

    // Classification Decision
    let category = "Legitimate";
    let confidenceScore = 95.0;
    let threatScore = 5;

    if (phishScore > spamScore && phishScore > 4) {
      category = "Phishing";
      threatScore = Math.min(99, Math.max(65, phishScore * 4.5 + (hasUrls ? 20 : 0)));
      confidenceScore = Math.min(99.6, Math.max(78, 80 + phishScore * 1.5));
    } else if (spamScore > phishScore && spamScore > 4) {
      category = "Spam";
      threatScore = Math.min(94, Math.max(45, spamScore * 4 + (capsRatio > 0.3 ? 15 : 0)));
      confidenceScore = Math.min(99.2, Math.max(70, 75 + spamScore * 2));
    } else {
      category = "Legitimate";
      threatScore = Math.min(18, Math.max(1, Math.floor(Math.random() * 8) + 1));
      confidenceScore = Math.min(99.9, Math.max(88, 93 + legitScore * 0.8));
    }

    // Sender reputation checks simulation
    let senderRepGrade = "Good reputation sender score";
    if (category === "Phishing") {
      senderRepGrade = "FAIL: DKIM spoofing warnings / Dynamic IP domain mismatch";
    } else if (category === "Spam") {
      senderRepGrade = "NEUTRAL: High-volume bulk marketer mailing lists";
    }

    return {
      category,
      threatScore: Math.round(threatScore),
      confidenceScore,
      body,
      urlRepGrade,
      senderRepGrade,
      hasUrls,
      urlIsPhish
    };
  }

  // Display results dynamically
  function displayAnalysisResults(analysis) {
    elements.verdictValue.textContent = analysis.category === "Phishing" ? "PHISHING THREAT DETECTED" : (analysis.category === "Spam" ? "SPAM CONTENT DETECTED" : "SECURE: LEGITIMATE EMAIL");
    
    // Banner styling
    elements.verdictBanner.className = "result-header-card";
    elements.verdictIcon.innerHTML = "";
    
    if (analysis.category === "Phishing") {
      elements.verdictBanner.classList.add("danger");
      elements.verdictBanner.style.backgroundColor = "rgba(239, 68, 68, 0.15)";
      elements.verdictBanner.style.border = "1px solid rgba(239, 68, 68, 0.3)";
      elements.verdictBanner.style.color = "var(--danger)";
      elements.verdictIcon.innerHTML = `<i data-lucide="shield-alert" style="width:36px; height:36px;"></i>`;
    } else if (analysis.category === "Spam") {
      elements.verdictBanner.classList.add("warning");
      elements.verdictBanner.style.backgroundColor = "rgba(245, 158, 11, 0.15)";
      elements.verdictBanner.style.border = "1px solid rgba(245, 158, 11, 0.3)";
      elements.verdictBanner.style.color = "var(--warning)";
      elements.verdictIcon.innerHTML = `<i data-lucide="mail-warning" style="width:36px; height:36px;"></i>`;
    } else {
      elements.verdictBanner.classList.add("success");
      elements.verdictBanner.style.backgroundColor = "rgba(34, 197, 94, 0.15)";
      elements.verdictBanner.style.border = "1px solid rgba(34, 197, 94, 0.3)";
      elements.verdictBanner.style.color = "var(--success)";
      elements.verdictIcon.innerHTML = `<i data-lucide="shield-check" style="width:36px; height:36px;"></i>`;
    }
    
    lucide.createIcons();

    // Scores
    elements.confidenceNum.textContent = analysis.confidenceScore.toFixed(1);
    elements.confidenceBar.style.width = `${analysis.confidenceScore}%`;
    elements.confidenceBar.style.backgroundColor = analysis.category === "Legitimate" ? "var(--success)" : (analysis.category === "Spam" ? "var(--warning)" : "var(--primary)");

    elements.threatNum.textContent = analysis.threatScore;
    elements.threatBar.style.width = `${analysis.threatScore}%`;
    elements.threatBar.style.backgroundColor = analysis.threatScore > 75 ? "var(--danger)" : (analysis.threatScore > 40 ? "var(--warning)" : "var(--success)");

    // Explainable Text Highlight
    elements.xaiHighlightedBody.innerHTML = generateExplainableHighlightText(analysis.body);

    // Reputation Cards
    const urlIcon = analysis.hasUrls ? (analysis.urlIsPhish ? "shield-alert" : "info") : "check-circle";
    const urlColor = analysis.hasUrls ? (analysis.urlIsPhish ? "var(--danger)" : "var(--warning)") : "var(--success)";
    elements.urlRepStatus.innerHTML = `
      <i data-lucide="${urlIcon}" style="color:${urlColor}"></i>
      <span>${analysis.urlRepGrade}</span>
    `;

    const senderIcon = analysis.category === "Phishing" ? "shield-alert" : (analysis.category === "Spam" ? "info" : "check-circle");
    const senderColor = analysis.category === "Phishing" ? "var(--danger)" : (analysis.category === "Spam" ? "var(--warning)" : "var(--success)");
    elements.senderRepStatus.innerHTML = `
      <i data-lucide="${senderIcon}" style="color:${senderColor}"></i>
      <span>${analysis.senderRepGrade}</span>
    `;

    lucide.createIcons();
  }

  // local SHAP highlighted output generator
  function generateExplainableHighlightText(bodyText) {
    // Escape standard characters
    const escaped = bodyText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
      
    // Split on lines/spaces to preserve tabs, spaces and line feeds
    const tokens = escaped.split(/(\s+)/);

    return tokens.map(token => {
      if (token.trim() === "") return token;
      
      // Remove punctuation to find matches in database vocabulary keys
      const clean = token.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'👉]/g, "").trim();
      
      if (window.mockData.vocabulary[clean] !== undefined) {
        const score = window.mockData.vocabulary[clean];
        let type = "legit";
        let label = "Legit Feature Attribution";
        
        if (score > 5.5) {
          type = "phish";
          label = "High Phishing Correlation";
        } else if (score > 0) {
          type = "spam";
          label = "Spam Content Correlation";
        }
        
        const sign = score > 0 ? "+" : "";
        return `<span class="word-highlight ${type}" data-tooltip="${clean.toUpperCase()}: ${sign}${score.toFixed(1)} ${label}">${token}</span>`;
      }
      return token;
    }).join("");
  }

  // ==========================================
  // AI INSIGHTS ENGINE
  // ==========================================
  function initInsights() {
    // 1. NLP Pipeline dynamic clicker setup
    const pipelineWrapper = elements.pipelineStepsWrapper;
    pipelineWrapper.innerHTML = window.mockData.pipelineSteps.map((step, idx) => {
      const activeCls = idx === 0 ? "active" : "";
      return `
        <div class="pipeline-step ${activeCls}" data-step="${step.id}">
          <div class="pipeline-number">${idx + 1}</div>
          <div class="pipeline-info">
            <div class="pipeline-title">${step.title}</div>
            <div class="pipeline-desc">${step.desc}</div>
          </div>
          <i data-lucide="chevron-right" style="width:16px; color:var(--text-muted);"></i>
        </div>
      `;
    }).join("");

    // Click handler for steps
    const stepCards = pipelineWrapper.querySelectorAll(".pipeline-step");
    stepCards.forEach(card => {
      card.addEventListener("click", () => {
        stepCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        
        const stepId = card.getAttribute("data-step");
        const stepObj = window.mockData.pipelineSteps.find(s => s.id === stepId);
        if (stepObj) {
          elements.pipelineDetailTitle.textContent = stepObj.title;
          elements.pipelineDetailDesc.textContent = stepObj.desc + " Essential processing step for clean neural embeddings extraction.";
          
          // Icon mapping
          let iconName = "info";
          if (stepId === "raw") iconName = "file-text";
          else if (stepId === "tokenization") iconName = "scissors";
          else if (stepId === "cleaning") iconName = "filter";
          else if (stepId === "lemmatization") iconName = "library";
          else if (stepId === "tfidf") iconName = "calculator";
          else if (stepId === "inference") iconName = "cpu";
          else if (stepId === "explainable") iconName = "eye";

          elements.pipelineDetailIcon.innerHTML = `<i data-lucide="${iconName}" style="width: 32px; height: 32px;"></i>`;
          lucide.createIcons();
        }
      });
    });

    // 2. Global Feature Importance Bars
    const features = [
      { label: "Specific URL matches (Suspicious hostnames)", val: 94 },
      { label: "Vocabulary matching weights (SHAP values)", val: 86 },
      { label: "Exclamation and special characters ratios", val: 58 },
      { label: "Subject header capitalization density", val: 42 },
      { label: "Average vocabulary word lengths ratio", val: 28 },
      { label: "Sender authentication grade mismatch", val: 19 }
    ];

    elements.featureBarsContainer.innerHTML = features.map(feat => {
      return `
        <div class="bar-row">
          <div class="bar-info">
            <span class="bar-label">${feat.label}</span>
            <span class="bar-weight">${feat.val}% importance</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" data-width="${feat.val}" style="width: 0%;"></div>
          </div>
        </div>
      `;
    }).join("");

    // 3. Word Cloud Generator
    const cloudWords = Object.entries(window.mockData.vocabulary);
    // Sort slightly randomly, filter to top 30
    const topWords = cloudWords
      .map(entry => ({ word: entry[0], val: entry[1] }))
      .sort(() => Math.random() - 0.5)
      .slice(0, 32);

    elements.wordCloudWrapper.innerHTML = topWords.map(entry => {
      const weight = entry.val;
      let colorClass = "legit";
      let fontSize = 12 + Math.abs(weight) * 2.8;

      if (weight > 5.5) {
        colorClass = "phish";
      } else if (weight > 0) {
        colorClass = "spam";
      }
      
      const colorVal = colorClass === "phish" ? "#F87171" : (colorClass === "spam" ? "#FBBF24" : "#4ADE80");
      const bgVal = colorClass === "phish" ? "rgba(239, 68, 68, 0.1)" : (colorClass === "spam" ? "rgba(245, 158, 11, 0.1)" : "rgba(34, 197, 94, 0.1)");
      
      return `
        <span class="cloud-word" style="font-size: ${fontSize}px; color: ${colorVal}; background-color: ${bgVal};" data-word="${entry.word}" data-weight="${weight.toFixed(1)}">
          ${entry.word}
        </span>
      `;
    }).join("");

    // Click handler for word cloud
    elements.wordCloudWrapper.querySelectorAll(".cloud-word").forEach(span => {
      span.addEventListener("click", () => {
        const word = span.getAttribute("data-word");
        const weight = parseFloat(span.getAttribute("data-weight"));
        const direction = weight > 0 ? "Spam/Phishing threat correlation" : "Legitimate safe correlation";
        alert(`Token: "${word}"\nAttribution Value: ${weight}\nSignificance: ${direction} in active SentinelAI classification model.`);
      });
    });
  }

  function animateFeatureBars() {
    const bars = elements.featureBarsContainer.querySelectorAll(".bar-fill");
    setTimeout(() => {
      bars.forEach(bar => {
        const widthVal = bar.getAttribute("data-width");
        bar.style.width = `${widthVal}%`;
      });
    }, 100);
  }

  // ==========================================
  // DATASET EXPLORER ENGINE
  // ==========================================
  function initDatasetExplorer() {
    state.explorer.filteredData = [...window.mockData.dataset];

    // Search input
    elements.explorerSearch.addEventListener("input", (e) => {
      state.explorer.searchQuery = e.target.value.toLowerCase();
      state.explorer.currentPage = 1;
      filterAndRenderDataset();
    });

    // Dropdown Class filter
    elements.explorerFilterClass.addEventListener("change", (e) => {
      state.explorer.filterClass = e.target.value;
      state.explorer.currentPage = 1;
      filterAndRenderDataset();
    });

    // Pagination Click events
    elements.btnPrevPage.addEventListener("click", () => {
      if (state.explorer.currentPage > 1) {
        state.explorer.currentPage -= 1;
        renderDatasetTable();
      }
    });

    elements.btnNextPage.addEventListener("click", () => {
      const maxPages = Math.ceil(state.explorer.filteredData.length / state.explorer.itemsPerPage);
      if (state.explorer.currentPage < maxPages) {
        state.explorer.currentPage += 1;
        renderDatasetTable();
      }
    });

    // Close Modal Events
    elements.btnCloseModal.addEventListener("click", closeModal);
    elements.inspectModal.addEventListener("click", (e) => {
      if (e.target === elements.inspectModal) closeModal();
    });

    filterAndRenderDataset();
  }

  function filterAndRenderDataset() {
    const q = state.explorer.searchQuery;
    const filter = state.explorer.filterClass;

    state.explorer.filteredData = window.mockData.dataset.filter(item => {
      const matchesSearch = item.subject.toLowerCase().includes(q);
      const matchesClass = filter === "ALL" || item.category === filter;
      return matchesSearch && matchesClass;
    });

    renderDatasetTable();
  }

  function renderDatasetTable() {
    const startIdx = (state.explorer.currentPage - 1) * state.explorer.itemsPerPage;
    const endIdx = startIdx + state.explorer.itemsPerPage;
    const pageItems = state.explorer.filteredData.slice(startIdx, endIdx);

    const maxPages = Math.max(1, Math.ceil(state.explorer.filteredData.length / state.explorer.itemsPerPage));
    
    // Render rows
    if (pageItems.length === 0) {
      elements.datasetTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 32px;">
            No matching training records found in corpus.
          </td>
        </tr>
      `;
    } else {
      elements.datasetTableBody.innerHTML = pageItems.map(item => {
        let badgeCls = "success";
        if (item.category === "Phishing") badgeCls = "danger";
        else if (item.category === "Spam") badgeCls = "warning";

        return `
          <tr>
            <td style="font-family:var(--font-mono); font-size:12px; color:var(--text-muted);">#${item.id}</td>
            <td style="font-weight: 500; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              ${item.subject}
            </td>
            <td><span class="badge ${badgeCls}">${item.category}</span></td>
            <td style="font-family:var(--font-mono); font-size:12px;">${item.date}</td>
            <td>${item.length} char</td>
            <td style="text-align: right;">
              <button class="btn-small inspect-btn" data-id="${item.id}">
                <i data-lucide="zoom-in" style="width: 12px; height: 12px; display:inline-block; vertical-align:middle; margin-right:4px;"></i>
                <span>Inspect</span>
              </button>
            </td>
          </tr>
        `;
      }).join("");

      // Reinitialize Lucide icons in table
      lucide.createIcons();

      // Bind inspectors
      elements.datasetTableBody.querySelectorAll(".inspect-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const recId = parseInt(btn.getAttribute("data-id"));
          inspectRecord(recId);
        });
      });
    }

    // Pagination info
    const totalCount = state.explorer.filteredData.length;
    const currentStart = totalCount === 0 ? 0 : startIdx + 1;
    const currentEnd = Math.min(endIdx, totalCount);

    elements.explorerShowingText.textContent = `Showing ${currentStart} to ${currentEnd} of ${totalCount} entries`;
    elements.currentPageNum.textContent = state.explorer.currentPage;
    elements.totalPageNum.textContent = maxPages;

    elements.btnPrevPage.disabled = state.explorer.currentPage === 1;
    elements.btnNextPage.disabled = state.explorer.currentPage === maxPages;
  }

  // Modal Open/Inspect details
  function inspectRecord(recordId) {
    const item = window.mockData.dataset.find(d => d.id === recordId);
    if (!item) return;

    elements.modalId.textContent = `#${item.id}`;
    elements.modalCategory.textContent = item.category.toUpperCase();
    
    // Category design colors
    elements.modalCategory.className = "modal-val-text badge";
    if (item.category === "Phishing") elements.modalCategory.classList.add("danger");
    else if (item.category === "Spam") elements.modalCategory.classList.add("warning");
    else elements.modalCategory.classList.add("success");

    elements.modalSubject.textContent = item.subject;
    elements.modalDate.textContent = item.date;
    elements.modalFeatLen.textContent = `${item.length} char`;
    elements.modalFeatUrls.textContent = item.urls;
    elements.modalFeatCaps.textContent = `${Math.round(item.upperRatio * 100)}%`;
    
    // Inject mock body description matching classification type
    let bodySnippet = "";
    if (item.category === "Phishing") {
      bodySnippet = `Subject: ${item.subject}\n\nAttention User,\n\nWe recently logged an authorized sign-on from an unknown location. To bypass suspend mechanisms on banking access cards, verify user credentials within 24 hours:\n\nhttp://security-update-verification.login-auth.com/rest\n\nThanks,\nSupport Admin`;
    } else if (item.category === "Spam") {
      bodySnippet = `Subject: ${item.subject}\n\nDEAR FRIEND,\n\nDO YOU WANT TO MAKE MILLIONS IN PASSIVE EARNINGS TODAY?? Click now to get cheap pills deals and bitcoin registration bonuses with no down payments needed! Guaranteed returns!\n\nBuy here: http://discount-shop-cheap.biz`;
    } else {
      bodySnippet = `Subject: ${item.subject}\n\nHi everyone,\n\nThis is a quick summary of the sprint alignment board updates and roadmaps reviews. We will discuss development roadblocks and tickets in Conference Room B tomorrow.\n\nRegards,\n Sarah J.`;
    }
    
    elements.modalBodyContent.textContent = bodySnippet;
    elements.inspectModal.classList.add("active");
  }

  function closeModal() {
    elements.inspectModal.classList.remove("active");
  }

  // ==========================================
  // RECENT ANALYSES FEED (DASHBOARD)
  // ==========================================
  function renderDashboardFeed() {
    const feedList = elements.dashboardFeedList;
    if (!feedList) return;

    feedList.innerHTML = state.feed.map(item => {
      let badgeCls = "success";
      let textCol = "var(--success)";
      if (item.category === "Phishing") {
        badgeCls = "danger";
        textCol = "var(--danger)";
      } else if (item.category === "Spam") {
        badgeCls = "warning";
        textCol = "var(--warning)";
      }

      return `
        <div class="feed-item">
          <div class="feed-item-info">
            <span class="feed-item-subject">${item.subject}</span>
            <div class="feed-item-meta">
              <span>Ingested: ${item.date}</span>
              <span>•</span>
              <span style="font-family:var(--font-mono); color:${textCol};">Threat: ${item.threatScore}/100</span>
            </div>
          </div>
          <div class="feed-item-right">
            <span class="badge ${badgeCls}">${item.category}</span>
            <span style="font-family:var(--font-mono); font-size:12px; font-weight:600; color:var(--text-secondary);">
              ${item.confidenceScore}% conf
            </span>
          </div>
        </div>
      `;
    }).join("");
  }
});
