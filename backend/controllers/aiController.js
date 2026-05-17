const cleanGoal = (goal) => goal.trim().replace(/\s+/g, ' ');

const titleCase = (value) =>
  value
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

const extractSubject = (goal) => {
  const withoutLeadingVerb = cleanGoal(goal)
    .replace(/^(build|create|make|develop|design|launch|implement|set up|setup|plan|write|learn)\s+/i, '')
    .replace(/[.!?]+$/g, '');

  return withoutLeadingVerb || cleanGoal(goal);
};

const uniqueTasks = (tasks) => [...new Set(tasks.map((task) => task.trim()).filter(Boolean))];

const buildRuleBasedTasks = (goal) => {
  const normalizedGoal = cleanGoal(goal).toLowerCase();
  const subject = extractSubject(goal);
  const subjectTitle = titleCase(subject);

  const rules = [
    {
      keywords: ['login', 'auth', 'authentication', 'jwt', 'signup', 'sign up'],
      tasks: [
        'Design login UI',
        'Create authentication API',
        'Add JWT login',
        'Validate user credentials',
        'Test authentication',
      ],
    },
    {
      keywords: ['website', 'portfolio', 'landing page', 'web page'],
      tasks: [
        `Define requirements for ${subject}`,
        'Create responsive page layout',
        'Build core sections and navigation',
        'Add content and visual assets',
        'Test the site on mobile and desktop',
        'Prepare the site for deployment',
      ],
    },
    {
      keywords: ['app', 'application', 'dashboard', 'system', 'platform'],
      tasks: [
        `Map the core workflow for ${subject}`,
        'Design the main user interface',
        'Implement the primary data model',
        'Build the main user actions',
        'Add validation and error handling',
        'Test the end-to-end flow',
      ],
    },
    {
      keywords: ['deploy', 'deployment', 'production', 'release'],
      tasks: [
        'Review production configuration',
        'Set required environment variables',
        'Build the production bundle',
        'Run deployment checks',
        'Deploy to the target environment',
        'Verify the live release',
      ],
    },
    {
      keywords: ['learn', 'study', 'practice', 'course'],
      tasks: [
        `Define learning goals for ${subject}`,
        'Collect beginner-friendly resources',
        'Create a weekly study plan',
        'Practice with a small project',
        'Review progress and fill knowledge gaps',
      ],
    },
    {
      keywords: ['blog', 'article', 'post', 'documentation', 'docs'],
      tasks: [
        `Outline the structure for ${subject}`,
        'Research supporting details',
        'Write the first draft',
        'Edit for clarity and flow',
        'Add examples or visuals',
        'Publish and review formatting',
      ],
    },
    {
      keywords: ['organize', 'setup', 'set up', 'office', 'workspace'],
      tasks: [
        `List requirements for ${subject}`,
        'Remove unnecessary items',
        'Group items by purpose',
        'Set up the primary workspace',
        'Label and document the new layout',
        'Review the setup after one work session',
      ],
    },
  ];

  const matchedRule = rules.find((rule) =>
    rule.keywords.some((keyword) => normalizedGoal.includes(keyword))
  );

  const fallbackTasks = [
    `Clarify the outcome for ${subjectTitle}`,
    `Break ${subject} into milestones`,
    'Create an implementation checklist',
    'Complete the first high-impact step',
    'Review progress against the goal',
    'Test and finalize the result',
  ];

  return uniqueTasks(matchedRule ? matchedRule.tasks : fallbackTasks).slice(0, 6);
};

// @desc    Generate tasks from a goal using rule-based logic
// @route   POST /api/ai/generate-tasks
// @access  Private
const generateTasks = async (req, res, next) => {
  try {
    const { goal } = req.body;

    if (typeof goal !== 'string' || !goal.trim()) {
      res.status(400);
      throw new Error('Please provide a goal');
    }

    const tasks = buildRuleBasedTasks(goal);

    res.status(200).json({ tasks });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateTasks,
  buildRuleBasedTasks,
};
