const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc    Generate subtasks from a goal
// @route   POST /api/ai/generate-tasks
// @access  Public
const generateTasks = async (req, res) => {
  const { goal } = req.body;

  if (!goal) {
    return res.status(400).json({ message: "Please provide a goal" });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    // Extract a potential project name from the goal (first 2-3 words)
    const goalWords = goal.split(" ");
    const inferredProject = goalWords.slice(0, 2).join(" ") || "General";

    const prompt = `
      You are a task management expert. 
      Generate 3-6 actionable subtasks for the following goal: "${goal}".
      
      Requirements:
      1. Return ONLY a JSON array of objects.
      2. Each object must have:
         - "title": A concise, actionable task description.
         - "priority": Assign "Critical", "High", "Medium", or "Low" based on the task's importance to achieving the goal.
         - "project": Use "${inferredProject}" as the project name.
         - "status": Default to "Todo".
         - "due": A logical relative due date (e.g., "Today", "Tomorrow", "Next Week", "In 2 weeks"). 
           - Assign "Today" or "Tomorrow" to high-priority foundational tasks.
           - Assign "Next Week" or "Soon" to later-stage or lower-priority tasks.
         - "assignee": Default to "Unassigned".
      
      Example Response:
      [
        {"title": "Research competitors", "priority": "High", "project": "${inferredProject}", "status": "Todo", "due": "Tomorrow", "assignee": "Unassigned"},
        {"title": "Draft project proposal", "priority": "Medium", "project": "${inferredProject}", "status": "Todo", "due": "Next Week", "assignee": "Unassigned"}
      ]
      
      Do not include any markdown formatting, backticks, or extra text. Just the raw JSON array.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean potential markdown code blocks if Gemini ignores the "no backticks" instruction
    const cleanedText = text.replace(/```json|```/g, "").trim();
    
    let tasks;
    try {
      tasks = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", text);
      return res.status(500).json({ 
        message: "Failed to parse AI response", 
        error: parseError.message 
      });
    }

    // Secondary validation: ensure priority and due dates are present
    const validatedTasks = tasks.map(task => ({
      ...task,
      priority: task.priority || "Medium",
      due: task.due || "Soon",
      project: task.project || inferredProject,
      status: task.status || "Todo",
      assignee: task.assignee || "Unassigned"
    }));

    res.status(200).json(validatedTasks);
  } catch (error) {
    console.error("Gemini AI Error:", error);
    res.status(500).json({ 
      message: "AI Generation failed", 
      error: error.message 
    });
  }
};

module.exports = {
  generateTasks,
};
