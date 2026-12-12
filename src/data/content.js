

export const profile = {
  name: 'Avlokita Pathania',
  email: 'avlokita.pathania@gmail.com', 
  github: 'https://github.com/avlokitaa',
  linkedin: 'https://www.linkedin.com/in/avlokitapathania/',
  pinterest: 'https://pin.it/3uGczSFWT',
  resume: '/resume.pdf', 
  resumeName: 'Avlokita_Pathania_Resume.pdf',
}

// REPLACE WITH MY YOUTUBE EMBED URL (form: https://www.youtube.com/embed/VIDEO_ID)
export const YOUTUBE_EMBED = 'https://www.youtube.com/embed/YOUR_VIDEO_ID'

// Each repo currently points at your GitHub profile: REPLACE WITH THE PROJECT REPO URL
export const cases = [
  {
    id: 'CASE-01',
    title: 'Real-Time Driver Fatigue Detection',
    status: 'ACTIVE RESEARCH // IEEE & SPRINGER',
    tech: ['Python 3.13', 'OpenCV', 'MediaPipe', 'PERCLOS', 'CLAHE'],
    details:
      'Computer vision drowsiness & gaze pipeline featuring user-specific EAR/MOR calibration, sliding-window PERCLOS, head-pitch nod detection, CLAHE dim-light screen-flash compensation, and an interactive awake-confirmation alert loop.',
    repo: 'https://github.com/avlokitaa/driver-fatigue-detection',
    media: { type: 'gallery', images: ['/cases/fatigue-1.png', '/cases/fatigue-2.png'] },
  },
  {
    id: 'CASE-02',
    title: 'SVVAP — Multimodal Audio-Visual Deepfake Detector',
    status: '8TH / 35 TEAMS @ TENSOR 2026',
    tech: ['MediaPipe', 'Python', 'Gaze Tracking', 'Audio Waveform Analysis'],
    details:
      "Built with Team PAVS at PES University's state-level hackathon; fuses facial/eye-gaze inconsistency tracking with acoustic waveform anomaly detection to flag synthetic media.",
    repo: 'https://github.com/avlokitaa/SVVAP',
    media: { type: 'telemetry' },
  },
  {
    id: 'CASE-03',
    title: 'SpotIt — Civic Hazard Reporting App',
    status: 'DEPLOYED // FIELD TESTED',
    tech: ['Flutter', 'Firebase', 'Gemini API', 'flutter_map', 'Geolocator'],
    details:
      'Cross-platform mobile app allowing citizens to capture, geotag, and classify urban infrastructure hazards using Gemini AI on an interactive map.',
    repo: 'https://github.com/avlokitaa/spotit',
    media: { type: 'video' },
  },
  {
    id: 'CASE-04',
    title: 'Two-Tier Containerized Web Architecture',
    status: 'IN PROGRESS // DEVOPS',
    tech: ['Docker', 'Jenkins', 'CI/CD', 'Linux'],
    details: 'Automated multi-container two-tier web deployment pipeline orchestrated via Docker and Jenkins webhooks.',
    repo: profile.github,
    media: { type: 'pipeline' },
  },
  {
    id: 'CASE-05',
    title: 'Deadline Disaster',
    status: 'CLOSED CASE',
    tech: ['React', 'JavaScript', 'CSS'],
    details:
      'High-stakes, fast-paced interactive web experience built around surviving cascading academic and engineering deadlines.',
    repo: 'https://github.com/avlokitaa/deadline-disaster',
    media: { type: 'preview' },
  },
]

// Case #04 diagram. Illustrative outline: edit to match your real pipeline.
export const pipeline = [
  { name: 'Webhook', note: 'A push to the repository fires a webhook at Jenkins.', log: ['> push received on main', '> webhook delivered to Jenkins'] },
  { name: 'Jenkins', note: 'The Jenkins pipeline checks out the code and runs its stages.', log: ['[Pipeline] stage (Checkout)', '[Pipeline] stage (Build)'] },
  { name: 'Docker Build', note: 'Each tier is packaged into its own container image.', log: ['$ docker build -t web-tier .', '$ docker build -t db-tier ./db'] },
  { name: 'Deploy', note: 'Both containers are started together as a two-tier stack.', log: ['$ docker compose up -d', '> investigation ongoing'] },
]

export const menu = [
  { id: 'profile', label: 'About / Detective Profile' },
  { id: 'cases', label: 'Case Files' },
  { id: 'field', label: 'Field Experience & Leadership' },
  { id: 'arsenal', label: 'Tech Arsenal' },
  { id: 'dispatch', label: 'Resume Dossier' },
]

export const field = [
  { org: 'GDG On Campus BMSCE', role: 'Management Lead' },
  { org: 'Google', role: 'Google Student Ambassador' },
  { org: 'BMSCE Alumni Network', role: 'Social Media & Events Lead' },
  { org: 'Lighthouse', role: 'Creative Content & Media Associate Intern' },
]

export const certifications = ['Red Hat System Administrator', 'Linux Fundamentals', 'MERN Stack', 'NPTEL Information Retrieval']

export const arsenal = {
  Languages: ['Python', 'C', 'C++', 'Java', 'Dart', 'JavaScript', 'TypeScript', 'SQL'],
  'Full-Stack & Mobile': ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Flutter', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Firebase'],
  'AI / Computer Vision': ['OpenCV', 'MediaPipe', 'PyTorch', 'TensorFlow', 'Gemini API', 'LangChain'],
  'Cloud & DevOps': ['Docker', 'Jenkins', 'CI/CD', 'Linux', 'GCP', 'AWS'],
}
