import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//import * as Sentry from "@sentry/react";

// Sentry.init({
//   dsn: "https://95366b8d2b08d39d668915a4085c0794@o4510198154002432.ingest.us.sentry.io/4510198165602304",
//   // Setting this option to true will send default PII data to Sentry.
//   // For example, automatic IP address collection on events
  
//   sendDefaultPii: true

// });
import * as Sentry from "@sentry/react";

// Init Sentry - tương thích @sentry/react@10.20.0
Sentry.init({
  dsn: "https://cdc9c70ad11a29e43b6c2e8cf1fb345c@o4510198154002432.ingest.us.sentry.io/4510198280486912",

  // Bật logging SDK (structured logs)
  enableLogs: true,

  // Integrations: thêm những phần chỉ khi API tồn tại (an toàn)
  integrations: [
    // Browser tracing (performance)
    ...(typeof Sentry.browserTracingIntegration === "function"
      ? [Sentry.browserTracingIntegration()]
      : []),

    // Metrics aggregator (nếu export có sẵn)
    ...(Sentry.metrics && typeof Sentry.metrics.metricsAggregatorIntegration === "function"
      ? [Sentry.metrics.metricsAggregatorIntegration()]
      : []),

    // React Router v7 tracing (nếu bạn dùng React Router v7)
    ...(typeof Sentry.reactRouterV7BrowserTracingIntegration === "function"
      ? [Sentry.reactRouterV7BrowserTracingIntegration({ useEffect: React.useEffect })]
      : []),

    // Console -> Sentry logs (log, warn, error)
    ...(typeof Sentry.consoleLoggingIntegration === "function"
      ? [Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] })]
      : []),

    // Session Replay (nếu có)
    ...(typeof Sentry.replayIntegration === "function"
      ? [Sentry.replayIntegration({ maskAllText: false, blockAllMedia: false })]
      : []),
  ],

  // Performance & Replay sampling (tùy chỉnh theo nhu cầu)
  tracesSampleRate: 1.0,            // 1.0 = 100% (thận trọng khi production)
  replaysSessionSampleRate: 0.1,    // ghi 10% session bình thường
  replaysOnErrorSampleRate: 1.0,    // ghi 100% session khi có lỗi

  // Gửi PII (nếu bạn muốn)
  sendDefaultPii: true,
});


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
