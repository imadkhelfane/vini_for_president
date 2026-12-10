import { IDEA_CATEGORIES, type IdeaCategory } from "@/data/campaign";

export interface IdeaSubmissionPayload {
  title: string;
  description: string;
  category: IdeaCategory;
  name?: string;
  email?: string;
  website?: string; // Honeypot field for spam bots
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: {
    title: string;
    description: string;
    category: IdeaCategory;
    name: string;
    email: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateIdeaSubmission(
  raw: unknown
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!raw || typeof raw !== "object") {
    return {
      valid: false,
      errors: { form: "Invalid submission payload." },
    };
  }

  const data = raw as Record<string, unknown>;

  const title = typeof data.title === "string" ? data.title.trim() : "";
  const description =
    typeof data.description === "string" ? data.description.trim() : "";
  const category =
    typeof data.category === "string" ? data.category.trim() : "";
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";

  if (title.length < 3) {
    errors.title = "Please enter an idea title (at least 3 characters).";
  } else if (title.length > 120) {
    errors.title = "Idea title must be 120 characters or fewer.";
  }

  if (description.length < 10) {
    errors.description =
      "Please describe your idea in at least 10 characters so Vini's cabinet can act on it.";
  } else if (description.length > 2000) {
    errors.description = "Description must be 2,000 characters or fewer.";
  }

  if (!IDEA_CATEGORIES.includes(category as IdeaCategory)) {
    errors.category = "Please select a valid campaign category.";
  }

  if (name.length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (email.length > 0) {
    if (email.length > 120 || !EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address or leave it blank.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      title,
      description,
      category: category as IdeaCategory,
      name,
      email,
    },
  };
}
