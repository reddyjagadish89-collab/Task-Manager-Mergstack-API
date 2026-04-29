import Joi from "joi";

// ✅ Create Task Schema (NO userId here)
export const createTaskSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),

  description: Joi.string()
    .allow("")
    .optional(),

  status: Joi.string()
    .valid("pending", "in_progress", "completed")
    .optional(),

  priority: Joi.string()
    .valid("low", "medium", "high")
    .optional(),

  dueDate: Joi.date()
    .optional()
    .allow(null),
});


// ✅ Update Task Schema (NO userId here)
export const updateTaskSchema = Joi.object({
  title: Joi.string().min(2).max(100).optional(),

  description: Joi.string()
    .allow("")
    .optional(),

  status: Joi.string()
    .valid("pending", "in_progress", "completed")
    .optional(),

  priority: Joi.string()
    .valid("low", "medium", "high")
    .optional(),

  dueDate: Joi.date()
    .optional()
    .allow(null),
});