# Backend Integration Map for Re-Mine AI

This map details how to replace local storage / mock data with real backend endpoints.

## Step-by-step Backend Integration Guide

1. **Configure Environment Variables**:
   In `.env` or production environment, set:
   ```env
   VITE_API_BASE_URL=https://api.yourdomain.com/v1
   ```

2. **Connect Auth Endpoints**:
   In [`src/services/api/auth.api.js`](file:///d:/remine-ai1/src/services/api/auth.api.js), uncomment the `apiClient` calls inside `loginApi`, `registerApi`, `logoutApi`, `resetPasswordApi`, `getCurrentUserApi`.

3. **Connect Device & Image Submission**:
   In [`src/services/api/submissions.api.js`](file:///d:/remine-ai1/src/services/api/submissions.api.js) and [`src/services/api/devices.api.js`](file:///d:/remine-ai1/src/services/api/devices.api.js), enable the API endpoints to post FormData or manual JSON payloads.

4. **Connect AI Pipeline & Analysis Polling**:
   In [`src/services/api/analyses.api.js`](file:///d:/remine-ai1/src/services/api/analyses.api.js) and [`src/hooks/useAnalysis.js`](file:///d:/remine-ai1/src/hooks/useAnalysis.js), point the polling interval to poll `GET /analyses/:id/status`.

5. **Connect Material, Recovery & Valuation Intelligence**:
   Replace static mock responses in [`src/services/api/materials.api.js`](file:///d:/remine-ai1/src/services/api/materials.api.js), [`src/services/api/recovery.api.js`](file:///d:/remine-ai1/src/services/api/recovery.api.js), [`src/services/api/valuation.api.js`](file:///d:/remine-ai1/src/services/api/valuation.api.js) with real response mappings.
