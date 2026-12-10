import { google } from "googleapis";
import type { IdeaCategory } from "@/data/campaign";

export class SheetsConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SheetsConfigurationError";
  }
}

export interface SheetIdeaRow {
  submissionId: string;
  submissionDate: string;
  title: string;
  description: string;
  category: IdeaCategory;
  name: string;
  email: string;
}

const SHEET_HEADERS = [
  "Submission ID",
  "Submission Date",
  "Idea Title",
  "Description",
  "Category",
  "Name",
  "Email",
];

function getSheetsConfig() {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;
  const sheetName =
    process.env.GOOGLE_SHEETS_SHEET_NAME?.trim() || "Ideas";

  if (!spreadsheetId || !clientEmail || !rawPrivateKey) {
    throw new SheetsConfigurationError(
      "Google Sheets integration is not configured yet. Please set GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, and GOOGLE_PRIVATE_KEY in your environment variables."
    );
  }

  const privateKey = rawPrivateKey.replace(/\\n/g, "\n");

  return {
    spreadsheetId,
    clientEmail,
    privateKey,
    sheetName,
  };
}

/**
 * Appends a validated idea submission to Google Sheets using a Service Account.
 * Automatically writes the header row if row 1 is empty.
 */
export async function appendIdeaToSheet(row: SheetIdeaRow): Promise<void> {
  const { spreadsheetId, clientEmail, privateKey, sheetName } =
    getSheetsConfig();

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  // Ensure the header row exists in A1:G1
  const headerRange = `${sheetName}!A1:G1`;
  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headerRange,
  });

  const firstRow = existing.data.values?.[0];
  if (!firstRow || firstRow.length === 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headerRange,
      valueInputOption: "RAW",
      requestBody: {
        values: [SHEET_HEADERS],
      },
    });
  }

  // Append the idea row
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:G`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          row.submissionId,
          row.submissionDate,
          row.title,
          row.description,
          row.category,
          row.name || "Anonymous",
          row.email || "",
        ],
      ],
    },
  });
}
