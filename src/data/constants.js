import {
  LayoutDashboard,
  Search,
  FlaskConical,
  Layers3,
  RotateCcw,
  IndianRupee,
  ClipboardCheck,
  Camera,
  ClipboardList,
  ImagePlus,
  ScanLine,
  Tag,
  Wrench,
} from 'lucide-react'

export const WORKSPACE_NAV_ITEMS = [
  { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, key: 'dashboard' },
  { name: 'Identify Device', to: '/method-selection', icon: Search, key: 'identify' },
  { name: 'Analysis', to: '/analysis', icon: FlaskConical, key: 'analysis' },
  { name: 'Materials', to: '/material-profile', icon: Layers3, key: 'materials' },
  { name: 'Recovery', to: '/recovery-profile', icon: RotateCcw, key: 'recovery' },
  { name: 'Valuation', to: '/value-estimation', icon: IndianRupee, key: 'valuation' },
  { name: 'Assessments', to: '/final-assessment', icon: ClipboardCheck, key: 'assessments' },
]

export const PAGE_CONTEXT_TITLES = {
  dashboard: 'Workspace overview',
  analysis: 'Device analysis',
  materials: 'Material intelligence',
  research: 'Material research',
  recovery: 'Recovery intelligence',
  evidence: 'Evidence',
  valuation: 'Valuation',
  assessments: 'Final assessment',
}

export const PATH_TO_ACTIVE_NAV_KEY = {
  '/dashboard': 'dashboard',
  '/method-selection': 'identify',
  '/upload': 'identify',
  '/device-details': 'identify',
  '/review': 'identify',
  '/analysis': 'analysis',
  '/material-profile': 'materials',
  '/material-research': 'materials',
  '/recovery-profile': 'recovery',
  '/material-evidence': 'recovery',
  '/value-estimation': 'valuation',
  '/final-assessment': 'assessments',
}

export const IDENTIFICATION_METHODS = [
  {
    id: 'image',
    label: 'UPLOAD IMAGES',
    title: 'Upload Images',
    copy: 'Let AI identify your device from photos.',
    to: '/upload',
    icon: Camera,
  },
  {
    id: 'manual',
    label: 'ENTER DETAILS MANUALLY',
    title: 'Enter Details Manually',
    copy: 'Already know your device? Enter its information.',
    to: '/device-details',
    icon: ClipboardList,
  },
]

export const UPLOAD_SLOTS = [
  { id: 'front', label: 'Front', required: true, icon: ImagePlus },
  { id: 'back', label: 'Back', required: true, icon: Camera },
  { id: 'side', label: 'Side', required: false, icon: ScanLine },
  { id: 'label', label: 'Label', required: false, icon: Tag },
  { id: 'damage', label: 'Damage', required: false, icon: Wrench },
]

export const DEVICE_CATEGORIES = [
  'Smartphone',
  'Tablet',
  'Laptop',
  'Desktop',
  'Monitor',
  'Television',
  'Printer',
  'Camera',
  'Gaming Console',
  'Other',
]

export const DEVICE_AGE_OPTIONS = [
  'Less than 1 year',
  '1–2 years',
  '3–5 years',
  '5–8 years',
  'More than 8 years',
  'Not sure',
]

export const DEVICE_WORKING_STATUS_OPTIONS = [
  'Working',
  'Partially Working',
  'Not Working',
  'Not Sure',
]

export const ANALYSIS_PIPELINE_STEPS = [
  'Image verification',
  'Device identification',
  'Component mapping',
  'Material composition analysis',
  'Recovery assessment',
  'Analysis complete',
]
