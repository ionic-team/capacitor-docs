```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Diploma Study — Hands-Free Audio & AI Tutor</title>
  <style>
    :root {
      --bg: #eef3f0;
      --fg: #16251d;
      --card: #ffffff;
      --accent: #17694a;
      --accent-hover: #12543b;
      --on-accent: #ffffff;
      --muted: #5d6f65;
      --border: #d3ddd7;
      --soft: #e1ece6;
      --ai-bg: #f4f9f6;
      --danger: #b91c1c;
      box-sizing: border-box;
      padding-top: env(safe-area-inset-top, 0px);
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }

    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --bg: #0f1713;
        --fg: #e6efe9;
        --card: #18231d;
        --accent: #5fd09a;
        --accent-hover: #79dca9;
        --on-accent: #08140e;
        --muted: #97a99f;
        --border: #2a3a31;
        --soft: #203028;
        --ai-bg: #14221b;
        --danger: #f87171;
        color-scheme: dark;
      }
    }

    :root[data-theme="dark"] {
      --bg: #0f1713;
      --fg: #e6efe9;
      --card: #18231d;
      --accent: #5fd09a;
      --accent-hover: #79dca9;
      --on-accent: #08140e;
      --muted: #97a99f;
      --border: #2a3a31;
      --soft: #203028;
      --ai-bg: #14221b;
      --danger: #f87171;
      color-scheme: dark;
    }

    * { box-sizing: border-box; }
    html { scroll-padding-top: env(safe-area-inset-top, 0px); }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--fg);
      font: 16px/1.55 "Noto Sans Bengali", "Kalpurush", system-ui, -apple-system, "Segoe UI", sans-serif;
      overflow-x: hidden;
    }

    main {
      max-width: 680px;
      margin: 0 auto;
      padding: 16px 16px 40px;
    }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    h1 { font-size: 1.5rem; line-height: 1.2; margin: 0; }
    h2 { margin: 4px 0 12px; font-size: 1.25rem; }
    h3 { margin: 18px 0 8px; font-size: 1rem; }

    .sub { color: var(--muted); margin: 2px 0 0; font-size: 0.9rem; }

    .controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
    }

    .theme-btn {
      width: 40px;
      height: 40px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font-size: 1.05rem;
      cursor: pointer;
    }

    .lang-toggle {
      display: flex;
      border: 1px solid var(--border);
      border-radius: 999px;
      overflow: hidden;
      background: var(--card);
    }

    .lang-toggle button {
      border: 0;
      background: none;
      color: var(--fg);
      padding: 8px 14px;
      font: inherit;
      font-weight: 600;
      min-height: 40px;
      cursor: pointer;
    }

    .lang-toggle button[aria-pressed="true"] {
      background: var(--accent);
      color: var(--on-accent);
    }

    .overview-bar {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 14px;
    }

    .overview-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .search-box {
      width: 100%;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font: inherit;
      margin-bottom: 12px;
    }

    .search-box:focus {
      outline: 2px solid var(--accent);
      border-color: var(--accent);
    }

    .subject-grid {
      display: grid;
      gap: 10px;
    }

    .card-btn {
      display: block;
      width: 100%;
      text-align: left;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      font: inherit;
      color: inherit;
      cursor: pointer;
      transition: transform 0.1s ease, border-color 0.15s ease;
    }

    .card-btn:hover { border-color: var(--accent); }
    .card-btn:active { transform: scale(0.99); }

    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
    }

    .card-btn b { font-size: 1.05rem; }
    .code-tag {
      font-size: 0.78rem;
      color: var(--accent);
      background: var(--soft);
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: 600;
    }

    .card-btn span.meta {
      display: block;
      color: var(--muted);
      font-size: 0.85rem;
      margin-top: 2px;
    }

    .progress-bar {
      height: 6px;
      border-radius: 3px;
      background: var(--soft);
      margin-top: 10px;
      overflow: hidden;
    }

    .progress-bar i {
      display: block;
      height: 100%;
      background: var(--accent);
      transition: width 0.25s ease;
    }

    .link-btn {
      border: 0;
      background: none;
      color: var(--accent);
      font: inherit;
      font-weight: 600;
      padding: 8px 0;
      min-height: 40px;
      cursor: pointer;
    }

    .chapter-row {
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 8px 10px;
      margin-bottom: 8px;
    }

    .chapter-row.done .chapter-title {
      color: var(--muted);
      text-decoration: line-through;
    }

    .chapter-title {
      flex: 1;
      min-width: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 8px 0;
      min-height: 44px;
      cursor: pointer;
    }

    .icon-btn {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      font-size: 1.1rem;
      cursor: pointer;
    }

    .icon-btn[aria-pressed="true"] {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .lesson-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 14px;
    }

    .action-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .pill-btn {
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      border-radius: 10px;
      padding: 9px 14px;
      font: inherit;
      font-weight: 600;
      font-size: 0.9rem;
      min-height: 40px;
      cursor: pointer;
    }

    .pill-btn.primary {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .pill-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    pre {
      white-space: pre-wrap;
      background: var(--soft);
      padding: 12px;
      border-radius: 10px;
      font: inherit;
      margin: 0 0 8px;
    }

    .answer-box {
      background: var(--soft);
      border-left: 4px solid var(--accent);
      padding: 10px 12px;
      border-radius: 8px;
      white-space: pre-line;
      margin-top: 8px;
    }

    /* AI Study Tutor Panel */
    .ai-panel {
      background: var(--ai-bg);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-top: 16px;
    }

    .ai-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }

    .ai-header h3 {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--accent);
    }

    .ai-settings-toggle {
      font-size: 0.82rem;
      color: var(--muted);
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 6px 10px;
      cursor: pointer;
    }

    .ai-config {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 12px;
      display: grid;
      gap: 8px;
      font-size: 0.88rem;
    }

    .ai-config[hidden] { display: none; }

    .ai-config select, .ai-config input {
      width: 100%;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
    }

    .ai-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 10px;
    }

    .chip {
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      border-radius: 999px;
      padding: 6px 12px;
      font: inherit;
      font-size: 0.82rem;
      cursor: pointer;
    }

    .chip:hover { border-color: var(--accent); }

    .ai-input-row {
      display: flex;
      gap: 8px;
    }

    .ai-input-row input {
      flex: 1;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font: inherit;
    }

    .ai-output {
      margin-top: 12px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      font-size: 0.94rem;
      white-space: pre-wrap;
      line-height: 1.6;
    }

    .ai-output:empty { display: none; }

    .nav-footer {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-top: 16px;
    }

    button:focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    #status-msg {
      min-height: 1.4em;
      color: var(--muted);
      font-size: 0.85rem;
      margin: 8px 0;
    }

    .footer-note {
      color: var(--muted);
      font-size: 0.82rem;
      margin-top: 18px;
      text-align: center;
    }

    /* Hands-Free Continuous Audio & Study Playlist Deck */
    .audio-deck {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-top: 16px;
      margin-bottom: 10px;
    }

    .audio-deck-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 0.86rem;
      font-weight: 600;
    }

    .audio-track-name {
      color: var(--accent);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .audio-controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .audio-btn {
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      border-radius: 10px;
      padding: 8px 12px;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      min-height: 40px;
    }

    .audio-btn.active {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .audio-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 10px;
      font-size: 0.84rem;
      color: var(--muted);
    }

    .audio-meta-row select {
      padding: 5px 8px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
      font-size: 0.84rem;
    }

    .playlist-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .seg-chunk {
      background: var(--soft);
      border-radius: 8px;
      padding: 2px 6px;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .seg-chunk.speaking {
      background: var(--accent);
      color: var(--on-accent);
      font-weight: 600;
    }

    .library-section {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-top: 16px;
    }

    .tab-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .tab-btn {
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      border-radius: 999px;
      padding: 7px 14px;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      min-height: 38px;
      cursor: pointer;
    }

    .tab-btn.active {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .lib-card {
      background: var(--ai-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 14px;
      margin-bottom: 10px;
    }

    .lib-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }

    .lib-card-body {
      white-space: pre-line;
      font-size: 0.94rem;
      line-height: 1.6;
      margin: 0;
    }

    /* Interactive Exam Feature Styles */
    .exam-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 14px;
    }

    .exam-controls-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }

    @media (max-width: 480px) {
      .exam-controls-grid {
        grid-template-columns: 1fr;
      }
    }

    .exam-controls-grid label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--muted);
    }

    .exam-controls-grid select {
      padding: 9px 10px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
      font-size: 0.92rem;
    }

    .exam-score-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      background: var(--soft);
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 14px;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .exam-q-box {
      background: var(--ai-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      margin-bottom: 12px;
    }

    .exam-q-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 0.8rem;
      color: var(--accent);
      font-weight: 600;
      margin-bottom: 8px;
    }

    .exam-q-text {
      font-size: 1.04rem;
      font-weight: 600;
      margin: 0 0 12px;
      line-height: 1.5;
    }

    .mcq-options {
      display: grid;
      gap: 8px;
    }

    .mcq-opt-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      text-align: left;
      background: var(--card);
      border: 2px solid var(--border);
      border-radius: 12px;
      padding: 11px 14px;
      font: inherit;
      color: var(--fg);
      cursor: pointer;
      min-height: 46px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .mcq-opt-btn:hover:not(:disabled) {
      border-color: var(--accent);
    }

    .mcq-opt-btn.selected {
      border-color: var(--accent);
      background: var(--soft);
    }

    .mcq-opt-btn.correct {
      border-color: #16a34a;
      background: rgba(22, 163, 74, 0.16);
      font-weight: 600;
    }

    .mcq-opt-btn.wrong {
      border-color: var(--danger);
      background: rgba(185, 28, 28, 0.14);
    }

    .opt-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: var(--soft);
      font-weight: 700;
      font-size: 0.85rem;
      flex: none;
    }

    .exam-written-box {
      display: grid;
      gap: 8px;
    }

    .exam-written-box input {
      width: 100%;
      padding: 11px 13px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font: inherit;
    }

    .exam-feedback {
      border-radius: 12px;
      padding: 12px 14px;
      margin-top: 12px;
      line-height: 1.55;
      white-space: pre-line;
    }

    .exam-feedback.pass {
      background: rgba(22, 163, 74, 0.14);
      border-left: 4px solid #16a34a;
    }

    .exam-feedback.fail {
      background: rgba(185, 28, 28, 0.12);
      border-left: 4px solid var(--danger);
    }

    /* Quick Action Hub, Planner, Flashcards & Formula Sheet */
    .quick-hub {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }

    @media (max-width: 480px) {
      .quick-hub {
        grid-template-columns: 1fr;
      }
    }

    .hub-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 12px;
      font: inherit;
      color: var(--fg);
      text-align: left;
      cursor: pointer;
      transition: border-color 0.15s ease, transform 0.1s ease;
    }

    .hub-btn:hover { border-color: var(--accent); }
    .hub-btn:active { transform: scale(0.99); }
    .hub-btn b { font-size: 0.94rem; color: var(--accent); }
    .hub-btn span { font-size: 0.78rem; color: var(--muted); }

    .planner-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 14px;
    }

    .planner-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }

    .planner-top b {
      color: var(--accent);
      font-size: 0.96rem;
    }

    .planner-date-input {
      padding: 5px 8px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
      font-size: 0.82rem;
    }

    .planner-stats {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 0.85rem;
      color: var(--muted);
      margin-bottom: 10px;
    }

    .planner-stats span strong {
      color: var(--fg);
    }

    .rec-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    /* 3D Flashcard Flip Mode */
    .flash-stage {
      perspective: 1000px;
      margin: 14px 0;
    }

    .flashcard {
      position: relative;
      width: 100%;
      min-height: 220px;
      transform-style: preserve-3d;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
      cursor: pointer;
    }

    .flashcard.flipped {
      transform: rotateY(180deg);
    }

    .flash-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      background: var(--card);
      border: 2px solid var(--border);
      border-radius: 16px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .flash-back {
      transform: rotateY(180deg);
      background: var(--ai-bg);
      border-color: var(--accent);
    }

    .flash-tag {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .flash-main {
      font-size: 1.06rem;
      font-weight: 600;
      line-height: 1.55;
      white-space: pre-line;
      margin: 10px 0;
    }

    .flash-hint {
      font-size: 0.8rem;
      color: var(--muted);
      text```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Diploma Study — Hands-Free Audio & AI Tutor</title>
  <style>
    :root {
      --bg: #eef3f0;
      --fg: #16251d;
      --card: #ffffff;
      --accent: #17694a;
      --accent-hover: #12543b;
      --on-accent: #ffffff;
      --muted: #5d6f65;
      --border: #d3ddd7;
      --soft: #e1ece6;
      --ai-bg: #f4f9f6;
      --danger: #b91c1c;
      box-sizing: border-box;
      padding-top: env(safe-area-inset-top, 0px);
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }

    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --bg: #0f1713;
        --fg: #e6efe9;
        --card: #18231d;
        --accent: #5fd09a;
        --accent-hover: #79dca9;
        --on-accent: #08140e;
        --muted: #97a99f;
        --border: #2a3a31;
        --soft: #203028;
        --ai-bg: #14221b;
        --danger: #f87171;
        color-scheme: dark;
      }
    }

    :root[data-theme="dark"] {
      --bg: #0f1713;
      --fg: #e6efe9;
      --card: #18231d;
      --accent: #5fd09a;
      --accent-hover: #79dca9;
      --on-accent: #08140e;
      --muted: #97a99f;
      --border: #2a3a31;
      --soft: #203028;
      --ai-bg: #14221b;
      --danger: #f87171;
      color-scheme: dark;
    }

    * { box-sizing: border-box; }
    html { scroll-padding-top: env(safe-area-inset-top, 0px); }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--fg);
      font: 16px/1.55 "Noto Sans Bengali", "Kalpurush", system-ui, -apple-system, "Segoe UI", sans-serif;
      overflow-x: hidden;
    }

    main {
      max-width: 680px;
      margin: 0 auto;
      padding: 16px 16px 40px;
    }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }

    h1 { font-size: 1.5rem; line-height: 1.2; margin: 0; }
    h2 { margin: 4px 0 12px; font-size: 1.25rem; }
    h3 { margin: 18px 0 8px; font-size: 1rem; }

    .sub { color: var(--muted); margin: 2px 0 0; font-size: 0.9rem; }

    .controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
    }

    .theme-btn {
      width: 40px;
      height: 40px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font-size: 1.05rem;
      cursor: pointer;
    }

    .lang-toggle {
      display: flex;
      border: 1px solid var(--border);
      border-radius: 999px;
      overflow: hidden;
      background: var(--card);
    }

    .lang-toggle button {
      border: 0;
      background: none;
      color: var(--fg);
      padding: 8px 14px;
      font: inherit;
      font-weight: 600;
      min-height: 40px;
      cursor: pointer;
    }

    .lang-toggle button[aria-pressed="true"] {
      background: var(--accent);
      color: var(--on-accent);
    }

    .overview-bar {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 14px;
    }

    .overview-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .search-box {
      width: 100%;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font: inherit;
      margin-bottom: 12px;
    }

    .search-box:focus {
      outline: 2px solid var(--accent);
      border-color: var(--accent);
    }

    .subject-grid {
      display: grid;
      gap: 10px;
    }

    .card-btn {
      display: block;
      width: 100%;
      text-align: left;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      font: inherit;
      color: inherit;
      cursor: pointer;
      transition: transform 0.1s ease, border-color 0.15s ease;
    }

    .card-btn:hover { border-color: var(--accent); }
    .card-btn:active { transform: scale(0.99); }

    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
    }

    .card-btn b { font-size: 1.05rem; }
    .code-tag {
      font-size: 0.78rem;
      color: var(--accent);
      background: var(--soft);
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: 600;
    }

    .card-btn span.meta {
      display: block;
      color: var(--muted);
      font-size: 0.85rem;
      margin-top: 2px;
    }

    .progress-bar {
      height: 6px;
      border-radius: 3px;
      background: var(--soft);
      margin-top: 10px;
      overflow: hidden;
    }

    .progress-bar i {
      display: block;
      height: 100%;
      background: var(--accent);
      transition: width 0.25s ease;
    }

    .link-btn {
      border: 0;
      background: none;
      color: var(--accent);
      font: inherit;
      font-weight: 600;
      padding: 8px 0;
      min-height: 40px;
      cursor: pointer;
    }

    .chapter-row {
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 8px 10px;
      margin-bottom: 8px;
    }

    .chapter-row.done .chapter-title {
      color: var(--muted);
      text-decoration: line-through;
    }

    .chapter-title {
      flex: 1;
      min-width: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 8px 0;
      min-height: 44px;
      cursor: pointer;
    }

    .icon-btn {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      font-size: 1.1rem;
      cursor: pointer;
    }

    .icon-btn[aria-pressed="true"] {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .lesson-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 14px;
    }

    .action-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .pill-btn {
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      border-radius: 10px;
      padding: 9px 14px;
      font: inherit;
      font-weight: 600;
      font-size: 0.9rem;
      min-height: 40px;
      cursor: pointer;
    }

    .pill-btn.primary {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .pill-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    pre {
      white-space: pre-wrap;
      background: var(--soft);
      padding: 12px;
      border-radius: 10px;
      font: inherit;
      margin: 0 0 8px;
    }

    .answer-box {
      background: var(--soft);
      border-left: 4px solid var(--accent);
      padding: 10px 12px;
      border-radius: 8px;
      white-space: pre-line;
      margin-top: 8px;
    }

    /* AI Study Tutor Panel */
    .ai-panel {
      background: var(--ai-bg);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-top: 16px;
    }

    .ai-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }

    .ai-header h3 {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--accent);
    }

    .ai-settings-toggle {
      font-size: 0.82rem;
      color: var(--muted);
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 6px 10px;
      cursor: pointer;
    }

    .ai-config {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 12px;
      display: grid;
      gap: 8px;
      font-size: 0.88rem;
    }

    .ai-config[hidden] { display: none; }

    .ai-config select, .ai-config input {
      width: 100%;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
    }

    .ai-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 10px;
    }

    .chip {
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      border-radius: 999px;
      padding: 6px 12px;
      font: inherit;
      font-size: 0.82rem;
      cursor: pointer;
    }

    .chip:hover { border-color: var(--accent); }

    .ai-input-row {
      display: flex;
      gap: 8px;
    }

    .ai-input-row input {
      flex: 1;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font: inherit;
    }

    .ai-output {
      margin-top: 12px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      font-size: 0.94rem;
      white-space: pre-wrap;
      line-height: 1.6;
    }

    .ai-output:empty { display: none; }

    .nav-footer {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-top: 16px;
    }

    button:focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    #status-msg {
      min-height: 1.4em;
      color: var(--muted);
      font-size: 0.85rem;
      margin: 8px 0;
    }

    .footer-note {
      color: var(--muted);
      font-size: 0.82rem;
      margin-top: 18px;
      text-align: center;
    }

    /* Hands-Free Continuous Audio & Study Playlist Deck */
    .audio-deck {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-top: 16px;
      margin-bottom: 10px;
    }

    .audio-deck-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 0.86rem;
      font-weight: 600;
    }

    .audio-track-name {
      color: var(--accent);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .audio-controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .audio-btn {
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      border-radius: 10px;
      padding: 8px 12px;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      min-height: 40px;
    }

    .audio-btn.active {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .audio-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 10px;
      font-size: 0.84rem;
      color: var(--muted);
    }

    .audio-meta-row select {
      padding: 5px 8px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
      font-size: 0.84rem;
    }

    .playlist-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .seg-chunk {
      background: var(--soft);
      border-radius: 8px;
      padding: 2px 6px;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .seg-chunk.speaking {
      background: var(--accent);
      color: var(--on-accent);
      font-weight: 600;
    }

    .library-section {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-top: 16px;
    }

    .tab-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .tab-btn {
      border: 1px solid var(--border);
      background: var(--soft);
      color: var(--fg);
      border-radius: 999px;
      padding: 7px 14px;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      min-height: 38px;
      cursor: pointer;
    }

    .tab-btn.active {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    .lib-card {
      background: var(--ai-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 14px;
      margin-bottom: 10px;
    }

    .lib-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }

    .lib-card-body {
      white-space: pre-line;
      font-size: 0.94rem;
      line-height: 1.6;
      margin: 0;
    }

    /* Interactive Exam Feature Styles */
    .exam-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 14px;
    }

    .exam-controls-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }

    @media (max-width: 480px) {
      .exam-controls-grid {
        grid-template-columns: 1fr;
      }
    }

    .exam-controls-grid label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--muted);
    }

    .exam-controls-grid select {
      padding: 9px 10px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
      font-size: 0.92rem;
    }

    .exam-score-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      background: var(--soft);
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 14px;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .exam-q-box {
      background: var(--ai-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      margin-bottom: 12px;
    }

    .exam-q-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 0.8rem;
      color: var(--accent);
      font-weight: 600;
      margin-bottom: 8px;
    }

    .exam-q-text {
      font-size: 1.04rem;
      font-weight: 600;
      margin: 0 0 12px;
      line-height: 1.5;
    }

    .mcq-options {
      display: grid;
      gap: 8px;
    }

    .mcq-opt-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      text-align: left;
      background: var(--card);
      border: 2px solid var(--border);
      border-radius: 12px;
      padding: 11px 14px;
      font: inherit;
      color: var(--fg);
      cursor: pointer;
      min-height: 46px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .mcq-opt-btn:hover:not(:disabled) {
      border-color: var(--accent);
    }

    .mcq-opt-btn.selected {
      border-color: var(--accent);
      background: var(--soft);
    }

    .mcq-opt-btn.correct {
      border-color: #16a34a;
      background: rgba(22, 163, 74, 0.16);
      font-weight: 600;
    }

    .mcq-opt-btn.wrong {
      border-color: var(--danger);
      background: rgba(185, 28, 28, 0.14);
    }

    .opt-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: var(--soft);
      font-weight: 700;
      font-size: 0.85rem;
      flex: none;
    }

    .exam-written-box {
      display: grid;
      gap: 8px;
    }

    .exam-written-box input {
      width: 100%;
      padding: 11px 13px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font: inherit;
    }

    .exam-feedback {
      border-radius: 12px;
      padding: 12px 14px;
      margin-top: 12px;
      line-height: 1.55;
      white-space: pre-line;
    }

    .exam-feedback.pass {
      background: rgba(22, 163, 74, 0.14);
      border-left: 4px solid #16a34a;
    }

    .exam-feedback.fail {
      background: rgba(185, 28, 28, 0.12);
      border-left: 4px solid var(--danger);
    }

    /* Quick Action Hub, Planner, Flashcards & Formula Sheet */
    .quick-hub {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }

    @media (max-width: 480px) {
      .quick-hub {
        grid-template-columns: 1fr;
      }
    }

    .hub-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 12px;
      font: inherit;
      color: var(--fg);
      text-align: left;
      cursor: pointer;
      transition: border-color 0.15s ease, transform 0.1s ease;
    }

    .hub-btn:hover { border-color: var(--accent); }
    .hub-btn:active { transform: scale(0.99); }
    .hub-btn b { font-size: 0.94rem; color: var(--accent); }
    .hub-btn span { font-size: 0.78rem; color: var(--muted); }

    .planner-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 14px;
    }

    .planner-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }

    .planner-top b {
      color: var(--accent);
      font-size: 0.96rem;
    }

    .planner-date-input {
      padding: 5px 8px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--fg);
      font: inherit;
      font-size: 0.82rem;
    }

    .planner-stats {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 0.85rem;
      color: var(--muted);
      margin-bottom: 10px;
    }

    .planner-stats span strong {
      color: var(--fg);
    }

    .rec-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    /* 3D Flashcard Flip Mode */
    .flash-stage {
      perspective: 1000px;
      margin: 14px 0;
    }

    .flashcard {
      position: relative;
      width: 100%;
      min-height: 220px;
      transform-style: preserve-3d;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
      cursor: pointer;
    }

    .flashcard.flipped {
      transform: rotateY(180deg);
    }

    .flash-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      background: var(--card);
      border: 2px solid var(--border);
      border-radius: 16px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .flash-back {
      transform: rotateY(180deg);
      background: var(--ai-bg);
      border-color: var(--accent);
    }

    .flash-tag {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .flash-main {
      font-size: 1.06rem;
      font-weight: 600;
      line-height: 1.55;
      white-space: pre-line;
      margin: 10px 0;
    }

    .flash-hint {
      font-size: 0.8rem;
      color: var(--muted);
      text
