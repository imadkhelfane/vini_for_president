export class SheetsConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SheetsConfigurationError";
  }
}

export interface IdeaSubmissionRow {
  submissionId: string;
  submissionDate: string;
  title: string;
  description: string;
  category: string;
  name: string;
  email: string;
}

export async function appendIdeaToSheet(row: IdeaSubmissionRow): Promise<void> {
  const webhookUrl = process.env.APPS_SCRIPT_WEBHOOK_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;

  if (!webhookUrl || !secret) {
    throw new SheetsConfigurationError(
      "Google Apps Script webhook is not configured."
    );
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...row, secret }),
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error(`Apps Script responded with status ${response.status}`);
  }

  const result = (await response.json()) as { ok?: boolean; error?: string };
  if (!result.ok) {
    throw new Error(result.error || "Apps Script failed to append row.");
  }
}