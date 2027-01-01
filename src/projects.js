const github = 'https://github.com/Mitansh-09';

export const projects = [
  {
    evidence: ['In the transport test, the first request timed out. Retrying with the same ID left one confirmed reservation on file.', 'https://github.com/Mitansh-09/UndoWeb/blob/main/tests/booking-retry.test.mjs'],
    id: 'undo', slug: 'undoweb', name: 'UndoWeb', type: 'Systems', graphic: 'recovery',
    summary: 'Recover a trip when one booking fails and another times out.',
    stack: ['JavaScript', 'Node.js', 'Cloudflare Workers'],
    live: 'https://undoweb.mitansh-09.workers.dev/', repo: github + '/UndoWeb',
    proof: ['Passing CI run', github + '/UndoWeb/actions/runs/52331203523'],
    detail: [
      'I built the browser recovery console and SDK for three simulated providers. The demo lets you reconcile an uncertain reservation, review cancellations, and inspect a receipt.',
      'A stable request ID lets a provider recognize a retry as the original booking. The provider test confirms a retry after a timeout returns the original reservation.'
    ]
  },
  {
    evidence: ['In the concurrency test, an online booking and an overlapping walk-in received distinct tokens, 1 and 2, in the same queue.', 'https://github.com/Mitansh-09/queuewise/blob/c9cf97f4d3b1e020cc00bf0011f7c4b84d4624dc/tests/token-allocation.test.mjs'],
    id: 'queue', slug: 'queuewise', name: 'QueueWise', type: 'Web apps', graphic: 'queue',
    summary: 'One live queue for appointments and walk-ins.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    live: 'https://queuewise-xi.vercel.app/', repo: github + '/queuewise',
    proof: ['Passing CI run', github + '/queuewise/actions/runs/52331364816'],
    detail: [
      'I built the customer tracking and staff queue views. PostgreSQL locks the service session while allocating tokens so simultaneous requests receive different numbers.',
      'The concurrency test caught a schema rule that rejected accountless walk-ins. The migration allows them while requiring an account for online bookings. A production smoke test verified that staff could call online token 1 and then walk-in token 2 in the same session. Test records were rolled back.'
    ]
  },
  {
    evidence: ['The dataset covers six Sanskrit interpretation tasks with 150 hand-annotated episodes each, 900 in total.', 'https://github.com/Mitansh-09/Sanskrit-Env#dataset-statistics'],
    id: 'sanskrit', slug: 'sanskritenv', name: 'SanskritEnv', type: 'Applied AI', graphic: 'sanskrit',
    summary: 'A reinforcement learning environment for Sanskrit manuscript interpretation.',
    stack: ['Python', 'PyTorch', 'OpenEnv'],
    live: 'https://huggingface.co/spaces/Adityahars/Sanskrit-env', repo: github + '/Sanskrit-Env',
    detail: [
      'I implemented scoring rules for Sanskrit interpretation tasks, from selecting a word’s meaning to restoring a manuscript.',
      'Our project reached the finals of the Meta PyTorch OpenEnv Hackathon.'
    ]
  },
  {
    id: 'resume', name: 'ResumeIQ', type: 'Applied AI', graphic: 'resume',
    summary: 'Compare a résumé with a job description and plan how to close the gaps.',
    stack: ['React', 'Firebase', 'Gemini'],
    live: 'https://getresumeiq.vercel.app/', repo: github + '/ResumeIQ',
    detail: ['I built three workflows for job-description analysis, skill planning, and interview preparation.']
  },
  {
    id: 'pixel', name: 'PixelForge', type: 'Web apps', graphic: 'pixel',
    summary: 'Convert, resize, compress, and edit images entirely in the browser.',
    stack: ['React', 'Vite', 'Canvas'],
    live: 'https://pixel-forge-tan.vercel.app/', repo: github + '/PixelForge',
    detail: ['Image processing happens on the device. A single browser interface handles format conversion, resizing, cropping, filters, and watermarking.']
  },
  {
    id: 'notes', name: 'Notes Q&A API', type: 'Applied AI', graphic: 'notes',
    summary: 'Ask questions about your notes and get answers with source citations.',
    stack: ['Python', 'FastAPI', 'LangGraph'],
    live: 'https://ai-engineering-project-1-om4n.onrender.com/docs', liveLabel: 'API docs', repo: github + '/Ai-Engineering-Project-1',
    detail: ['The pipeline expands the query, retrieves and ranks passages by cosine similarity, then answers using those passages. The API shows citations and handles follow-up questions.', 'The hosted API can take a moment to wake up.']
  },
  {
    id: 'drive', name: 'DriveLegal', type: 'Applied AI', graphic: 'drive',
    summary: 'Explore and compare traffic rules across six countries.',
    stack: ['React', 'Gemini', 'Retrieval'],
    live: 'https://drivelegal-alpha.vercel.app/', repo: github + '/DriveLegal',
    detail: ['A research prototype with multilingual search across more than 79 traffic rules, source links, and side-by-side fine comparisons.']
  },
  {
    id: 'medvault', name: 'MedVault', type: 'Web apps', graphic: 'medvault',
    summary: 'Organize personal health documents and find participating clinics.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    live: 'https://medvault-health.vercel.app/', repo: github + '/queuewise-clinic-queue',
    detail: ['The application combines a personal document vault and medication reminders with clinician listings and a same-day queue for participating clinics.']
  },
];

export const archive = [
  ['Citizen Fraud Shield', 'https://citizen-fraud-shield-three.vercel.app/'],
  ['BuilderScore AI', 'https://builderscore-ai.vercel.app/'],
  ['Wall Calendar', 'https://wall-calander.vercel.app/'],
  ['Finance Dashboard', 'https://mitansh-09.github.io/Finance-Dashboard/'],
  ['GALAX-8', 'https://mitansh-09.github.io/galax-8/'],
  ['Job Listing Portal', 'https://mitansh-09.github.io/Job-Listing-Portal/'],
  ['Dicee', 'https://mitansh-09.github.io/JS-Project1-Dice-Game/'],
  ['Mini Quote Saver', 'https://mitansh-09.github.io/Mini-Quotes-Saver/'],
  ['Task Planner', 'https://mitansh-09.github.io/Task-Planner/'],
  ['Tic-Tac-Toe', 'https://mitansh-09.github.io/Tic-Tac-Toe-Game/'],
];
