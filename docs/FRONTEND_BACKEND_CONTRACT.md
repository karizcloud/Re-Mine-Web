# Re-Mine AI Frontend <-> Backend Integration Contract

## Base Configuration

Environment variable: `VITE_API_BASE_URL` (default: `http://localhost:8000/api`)

## API Service Endpoints Summary

### 1. Auth Service (`src/services/api/auth.api.js`)

- `POST /auth/login` — Parameters: `{ email, password }` -> Returns: `{ user, token }`
- `POST /auth/register` — Parameters: `{ name, email, password }` -> Returns: `{ success: true }`
- `POST /auth/logout` — Header: `Authorization: Bearer <token>` -> Returns: `{ success: true }`
- `POST /auth/reset-password` — Parameters: `{ email, newPassword }` -> Returns: `{ ok: true }`
- `GET /auth/me` — Header: `Authorization: Bearer <token>` -> Returns: `{ id, name, email }`

### 2. Submissions Service (`src/services/api/submissions.api.js`)

- `POST /submissions/images` — Content-Type: `multipart/form-data` or Base64 payload -> Returns: `{ id, status }`
- `GET /submissions/:id` — Returns submission images metadata.

### 3. Devices Service (`src/services/api/devices.api.js`)

- `POST /devices` — Body: `{ brand, model, category, specification, approximateAge, workingStatus }` -> Returns: `{ id, device }`

### 4. Analyses Service (`src/services/api/analyses.api.js`)

- `POST /analyses` — Body: `{ submissionId }` -> Returns: `{ analysisId, status: "processing", progress: 0 }`
- `GET /analyses/:id/status` -> Returns: `{ status: "processing" | "complete", progress: number }`

### 5. Materials Service (`src/services/api/materials.api.js`)

- `GET /analyses/:id/materials` -> Returns array of material tuples `[name, relevance, locations, colorClass]`

### 6. Recovery Service (`src/services/api/recovery.api.js`)

- `GET /analyses/:id/recovery` -> Returns: `{ recovery: { potential, confidence }, evidence: { confidence } }`

### 7. Valuation Service (`src/services/api/valuation.api.js`)

- `GET /analyses/:id/valuation` -> Returns: `{ estimatedValue, theoreticalValue, breakdown: [[material, quantity, refValue, total, percent, color]] }`

### 8. Assessments Service (`src/services/api/assessments.api.js`)

- `GET /assessments` -> Returns recent assessment history list.
- `GET /assessments/:id` -> Returns full assessment data object.
