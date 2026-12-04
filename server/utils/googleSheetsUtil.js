
// import { google } from "googleapis";

// const getGoogleSheetsClient = async () => {
//   const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

//   if (!credentialsPath) {
//     throw new Error(
//       "GOOGLE_APPLICATION_CREDENTIALS is missing in environment variables"
//     );
//   }

//   if (!process.env.GOOGLE_SHEET_ID) {
//     throw new Error("GOOGLE_SHEET_ID is missing in environment variables");
//   }

//   const auth = new google.auth.GoogleAuth({
//     keyFile: credentialsPath,
//     scopes: [
//       "https://www.googleapis.com/auth/spreadsheets",
//     ],
//   });

//   const authClient = await auth.getClient();

//   return google.sheets({
//     version: "v4",
//     auth: authClient,
//   });
// };



import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { google } from "googleapis";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const loadCredentials = () => {
  // 1. Production: base64 env variable
  if (process.env.GOOGLE_SERVICE_ACCOUNT_BASE64) {
    const json = Buffer.from(
      process.env.GOOGLE_SERVICE_ACCOUNT_BASE64,
      "base64"
    ).toString("utf8");
    return JSON.parse(json);
  }

  // 2. Local: file (relative to this utility file, entha folder name-layum work aagum)
  // Indha file server/utils/ la irundha ".." = server
  const filePath = path.resolve(
    __dirname,
    "..",
    process.env.GOOGLE_SERVICE_ACCOUNT_FILE ||
      "config/google-service-account.json"
  );

  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  throw new Error(
    "Google credentials missing. Set GOOGLE_SERVICE_ACCOUNT_BASE64 (production) or add server/config/google-service-account.json (local)"
  );
};

let sheetsClient = null;

const getGoogleSheetsClient = async () => {
  if (!process.env.GOOGLE_SHEET_ID) {
    throw new Error("GOOGLE_SHEET_ID is missing in environment variables");
  }

  if (sheetsClient) return sheetsClient;

  const auth = new google.auth.GoogleAuth({
    credentials: loadCredentials(), // keyFile illa, deprecated warning poidum
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const authClient = await auth.getClient();

  sheetsClient = google.sheets({ version: "v4", auth: authClient });
  return sheetsClient;
};


// Ensure the requested worksheet exists
const ensureWorksheet = async (sheets, sheetName) => {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  const response = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties",
  });

  const existingSheet = response.data.sheets?.find(
    (sheet) => sheet.properties.title === sheetName
  );

  if (existingSheet) return;

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          addSheet: {
            properties: {
              title: sheetName,
            },
          },
        },
      ],
    },
  });
};

// Common reusable Google Sheets function
export const appendToGoogleSheet = async ({ sheetName, columns, data }) => {
  try {
    const sheets = await getGoogleSheetsClient();
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    await ensureWorksheet(sheets, sheetName);

    const quotedSheetName = `'${sheetName.replace(/'/g, "''")}'`;

    const headerResponse = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${quotedSheetName}!A1:Z1`,
    });

    if (!headerResponse.data.values?.length) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${quotedSheetName}!A1`,
        valueInputOption: "RAW",
        requestBody: {
          values: [columns.map((column) => column.header || column.key)],
        },
      });
    }

    const records = Array.isArray(data) ? data : [data];

    const values = records.map((record) =>
      columns.map((column) => {
        const value = record[column.key];

        if (column.key === "phoneNumber") return `'${value ?? ""}`;
        if (Array.isArray(value)) return value.join(", ");

        return value ?? "";
      })
    );

    const result = await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${quotedSheetName}!A:Z`,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values },
    });

    return {
      success: true,
      sheetName,
      rowsAdded: values.length,
      updatedRange: result.data.updates?.updatedRange,
    };
  } catch (error) {
    console.error("Google Sheets utility error:", error.message);
    throw error;
  }
};
