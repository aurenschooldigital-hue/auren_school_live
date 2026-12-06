import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SCHOOL_NAME = "Auren International School";
const SCHOOL_TAGLINE = "AUREN – THE ART OF LEARNING.";
const SCHOOL_ADDRESS =
  process.env.SCHOOL_ADDRESS ||
  "AUREN International School · Putampalli, Near Yogi Vemana University, Kadapa, Andhra Pradesh - 516004.";
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: Number(process.env.EMAIL_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const BRAND = {
  primary: process.env.BRAND_PRIMARY || "#12254a", // navy (headings)
  accent: process.env.BRAND_ACCENT || "#c8a24a", // gold (borders)
  soft: process.env.BRAND_SOFT || "#f8f6f0", // soft cream (boxes/footer)
  goldText: "#8a6d1f", // dark gold (labels / tags)
  body: "#3d4660",
  muted: "#6b7280",
};

const LOGO_CID = "auren-school-logo";

const FONT_BODY = "'Inter', Arial, Helvetica, sans-serif";
const FONT_HEAD = "'Playfair Display', Georgia, 'Times New Roman', serif";

const assertEmailConfig = () => {
  if (
    !process.env.EMAIL_HOST ||
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS
  ) {
    throw new Error("Email configuration is missing");
  }
};

const fromAddress = () =>
  `"${SCHOOL_NAME}" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`;

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));

// ------------------------------------------
// ASSETS (logo + banner images) – never throw
// ------------------------------------------

const findAsset = (cid, candidates) => {
  try {
    for (const p of candidates) {
      if (fs.existsSync(p)) {
        const ext = path.extname(p).toLowerCase();
        const contentType =
          ext === ".svg"
            ? "image/svg+xml"
            : ext === ".jpg" || ext === ".jpeg"
            ? "image/jpeg"
            : ext === ".ico"
            ? "image/x-icon"
            : "image/png";
        return { filename: path.basename(p), path: p, cid, contentType };
      }
    }
  } catch (err) {
    console.warn("Asset attachment warning:", err.message);
  }
  return null;
};

const getLogoAttachment = () =>
  findAsset(LOGO_CID, [
    path.join(__dirname, "../assets/auren-logo.png"),
    path.join(__dirname, "../assets/Logo.svg"),
    path.join(__dirname, "../../public/favicon.ico"),
  ]);

// Banner images: put these files in /assets
//   enquiry-banner.png  -> open book illustration
//   otp-banner.png      -> compass / seal illustration
const BANNERS = {
  enquiry: {
    cid: "auren-banner-enquiry",
    files: ["enquiry-banner.png"],
  },
  otp: {
    cid: "auren-banner-otp",
    // falls back to the enquiry banner if otp banner file is missing
    files: ["otp-banner.png", "enquiry-banner.png"],
  },
};

const getBannerAttachment = (key = "enquiry") => {
  const banner = BANNERS[key] || BANNERS.enquiry;
  return findAsset(
    banner.cid,
    banner.files.map((f) => path.join(__dirname, "../assets", f))
  );
};

// ------------------------------------------
// SHARED DESIGN HELPERS
// ------------------------------------------

// Details box: [[label, value], ...] -> styled table (empty values removed)
const buildDetailRows = (rows) =>
  rows
    .filter(([, value]) =>
      Array.isArray(value) ? value.length > 0 : value
    )
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #eee9da;color:${BRAND.muted};font-size:13px;font-family:${FONT_BODY};vertical-align:top;width:42%;">
            ${esc(label)}
          </td>
          <td align="right" style="padding:9px 0;border-bottom:1px solid #eee9da;color:${BRAND.primary};font-size:13px;font-weight:700;font-family:${FONT_BODY};vertical-align:top;white-space:pre-line;">
            ${esc(Array.isArray(value) ? value.join(", ") : value)}
          </td>
        </tr>`
    )
    .join("");

const detailsBox = (title, rows) => `
  <table width="100%" cellpadding="0" cellspacing="0"
    style="background:${BRAND.soft};border:1px solid #e6dfc9;margin:6px 0 22px;">
    <tr>
      <td style="padding:22px 24px;">
        <div style="font-family:${FONT_BODY};font-size:10px;font-weight:700;letter-spacing:2px;color:${BRAND.goldText};text-transform:uppercase;padding-bottom:10px;border-bottom:1px solid #e6dfc9;">
          ${esc(title)}
        </div>
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${buildDetailRows(rows)}
        </table>
      </td>
    </tr>
  </table>`;

const paragraph = (html) => `
  <p style="margin:0 0 18px;font-family:${FONT_BODY};font-size:15px;line-height:1.7;color:${BRAND.body};">
    ${html}
  </p>`;

// 6 boxed OTP digits
const otpBoxes = (otp) => {
  const cells = String(otp)
    .split("")
    .map(
      (digit) => `
        <td style="padding:0 4px;">
          <div style="width:44px;height:50px;line-height:50px;text-align:center;background:#ffffff;border:1px solid ${BRAND.accent};font-family:${FONT_BODY};font-size:24px;font-weight:700;color:${BRAND.primary};">
            ${esc(digit)}
          </div>
        </td>`
    )
    .join("");

  return `
    <table width="100%" cellpadding="0" cellspacing="0"
      style="background:${BRAND.soft};border:1px solid ${BRAND.accent};margin:6px 0 20px;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <div style="font-family:${FONT_BODY};font-size:10px;font-weight:700;letter-spacing:2px;color:${BRAND.goldText};text-transform:uppercase;margin-bottom:14px;">
            One-Time Password
          </div>
          <table cellpadding="0" cellspacing="0" style="margin:0 auto;"><tr>${cells}</tr></table>
        </td>
      </tr>
    </table>`;
};

const footerContactLine = () =>
  [
    process.env.SCHOOL_PHONE && esc(process.env.SCHOOL_PHONE),
    process.env.SCHOOL_EMAIL && esc(process.env.SCHOOL_EMAIL),
    process.env.SCHOOL_WEBSITE && esc(process.env.SCHOOL_WEBSITE),
  ]
    .filter(Boolean)
    .join(" &nbsp;·&nbsp; ");

/**
 * Master layout used by EVERY email.
 * Returns { html, attachments } – pass both to transporter.sendMail.
 *
 * tag     : small gold label (e.g. "ENQUIRY RECEIVED")
 * title   : serif heading
 * content : inner html (paragraphs, details box, otp boxes...)
 * banner  : "enquiry" | "otp"
 */
const renderEmail = ({
  tag,
  title,
  content,
  banner = "enquiry",
  extraAttachments = [],
}) => {
  const logoUrl = process.env.EMAIL_LOGO_URL || "";

  const bannerUrl =
    banner === "otp"
      ? process.env.EMAIL_BANNER_OTP_URL ||
        process.env.EMAIL_BANNER_ENQUIRY_URL ||
        ""
      : process.env.EMAIL_BANNER_ENQUIRY_URL || "";

  // Only the resume files are attached now (images load from URLs)
  const attachments = [...extraAttachments];

  const logoHtml = logoUrl
    ? `<img src="${logoUrl}" alt="${SCHOOL_NAME}" width="200" style="display:block;width:200px;max-width:100%;height:auto;margin:0 auto;border:0;" />`
    : `<div style="font-family:${FONT_HEAD};font-size:22px;letter-spacing:4px;color:${BRAND.primary};font-weight:700;">${SCHOOL_NAME.toUpperCase()}</div>`;

  const bannerHtml = bannerUrl
    ? `<tr>
         <td style="padding:0 24px 26px;">
           <img src="${bannerUrl}" alt="" width="552" style="display:block;width:100%;height:auto;border:0;" />
         </td>
       </tr>`
    : "";

  const contact = footerContactLine();

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
  </head>
  <body style="margin:0;padding:0;background:#f1efe9;">
    <div style="background:#f1efe9;padding:28px 12px;font-family:${FONT_BODY};">
      <table align="center" width="100%" cellpadding="0" cellspacing="0"
        style="max-width:600px;background:#ffffff;border:1px solid #e6e1d3;border-top:4px solid ${BRAND.accent};">

        <!-- LOGO -->
        <tr>
          <td align="center" style="padding:26px 24px 22px;">
            ${logoHtml}
          </td>
        </tr>

        <!-- BANNER IMAGE -->
        ${bannerHtml}

        <!-- CONTENT -->
        <tr>
          <td style="padding:0 40px 8px;">
            <span style="display:inline-block;border:1px solid ${BRAND.accent};padding:5px 12px;font-family:${FONT_BODY};font-size:10px;font-weight:700;letter-spacing:2px;color:${BRAND.goldText};text-transform:uppercase;">
              ${esc(tag)}
            </span>
            <h1 style="margin:18px 0 14px;font-family:${FONT_HEAD};font-size:30px;line-height:1.25;color:${BRAND.primary};font-weight:700;">
              ${esc(title)}
            </h1>
            ${content}
          </td>
        </tr>

        <!-- TAGLINE -->
        <tr>
          <td style="padding:0 40px 22px;">
            <div style="border-top:1px solid #eee9da;padding-top:18px;font-family:${FONT_BODY};font-size:11px;font-weight:700;letter-spacing:2px;color:${BRAND.primary};">
              ${SCHOOL_TAGLINE}
            </div>
          </td>
        </tr>

        <!-- FOOTER -->
        <tr>
          <td align="center" style="background:${BRAND.soft};border-top:1px solid #e6dfc9;padding:20px 24px;">
            <div style="font-family:${FONT_BODY};font-size:10px;font-weight:700;letter-spacing:2px;color:${BRAND.goldText};margin-bottom:8px;">
              ${SCHOOL_TAGLINE}
            </div>
            <div style="font-family:${FONT_BODY};font-size:13px;font-weight:500;color:${BRAND.primary};margin-bottom:8px;">
              ${esc(SCHOOL_ADDRESS)}
            </div>
            ${
              contact
                ? `<div style="font-family:${FONT_BODY};font-size:11px;color:${BRAND.muted};">${contact}</div>`
                : ""
            }
          </td>
        </tr>

      </table>
    </div>
  </body>
  </html>`;

  return { html, attachments };
};

// ------------------------------------------
// OTP EMAIL
// ------------------------------------------

export const sendOtpEmail = async (email, otp) => {
  if (!email || !otp) {
    throw new Error("Email and OTP are required");
  }

  assertEmailConfig();

  const { html, attachments } = renderEmail({
    tag: "Password Reset",
    title: "Password Reset Verification",
    banner: "otp",
    content: `
      ${paragraph(
        `You requested to reset your ${SCHOOL_NAME} account password. Use the one-time password below to verify and continue.`
      )}
      ${otpBoxes(otp)}
      <p style="margin:0 0 14px;font-family:${FONT_BODY};font-size:13px;color:${BRAND.muted};">
        This OTP is valid for <strong style="color:${BRAND.primary};">5 minutes</strong>.
        Do not share this OTP with anyone.
      </p>
      ${paragraph(
        "If you did not request a password reset, please ignore this email."
      )}
      <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:12px;color:#9aa0ad;">
        This is an automated email from ${SCHOOL_NAME}. Please do not reply.
      </p>
    `,
  });

  const mailOptions = {
    from: fromAddress(),
    to: email,
    subject: `${SCHOOL_NAME} - Password Reset OTP`,
    attachments,
    html,
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error("OTP email sending error:", error.message);
    throw new Error("Failed to send OTP email");
  }
};

// ------------------------------------------
// CUSTOMER ENQUIRY CONFIRMATION EMAIL
// ------------------------------------------

export const sendEnquiryConfirmationEmail = async (enquiry) => {
  try {
    if (!enquiry?.email) {
      console.error("Customer enquiry email failed: No email recipient found.");
      return;
    }

    assertEmailConfig();

    const firstName = String(enquiry.fullName || "Parent/Guardian")
      .trim()
      .split(" ")[0];

    const summaryRows = [
      ["Parent / Guardian", enquiry.fullName],
      ["Student Name", enquiry.studentFullName],
      ["Relationship", enquiry.relationshipToStudent],
      ["Existing School", enquiry.existingSchool],
      ["Grade Interested In", enquiry.gradeInterestedIn],
      ["Academic Year", enquiry.academicYearOfInterest],
      ["Focus of Enquiry", enquiry.focusOfEnquiry],
      ["Additional Inquiries", enquiry.additionalInquiries],
    ];

    const { html, attachments } = renderEmail({
      tag: "Enquiry Received",
      title: `Thank you, ${firstName}!`,
      banner: "enquiry",
      content: `
        ${paragraph(
          `Thank you for your interest in ${SCHOOL_NAME}. We have successfully received your prospective admissions enquiry. Our Admissions Directorate will review your details and connect with your family shortly.`
        )}
        ${detailsBox("Your Enquiry Summary", summaryRows)}
        <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:14px;line-height:1.7;color:${BRAND.body};">
          Warm regards,<br/>
          <b style="color:${BRAND.primary};">${SCHOOL_NAME} Admissions Directorate</b>
        </p>
        <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:12px;color:#9aa0ad;">
          This is an automated confirmation of your lodged enquiry.
        </p>
      `,
    });

    const result = await transporter.sendMail({
      from: fromAddress(),
      to: enquiry.email.trim(),
      replyTo: process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER,
      subject: `Admissions Enquiry Received - ${SCHOOL_NAME}`,
      attachments,
      html,
    });

    console.log("Customer enquiry confirmation mail delivered:", result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error("Failed to send customer enquiry confirmation:", error);
    throw error;
  }
};

// ------------------------------------------
// ADMIN ENQUIRY NOTIFICATION EMAIL
// ------------------------------------------

export const sendEnquiryNotificationEmail = async (enquiry) => {
  assertEmailConfig();

  const adminEmail = process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER;

  const rows = [
    ["Parent / Guardian Name", enquiry.fullName],
    ["Email", enquiry.email],
    ["Country Code", enquiry.countryCode],
    ["Phone Number", enquiry.phoneNumber],
    ["Relationship", enquiry.relationshipToStudent],
    ["Student Name", enquiry.studentFullName],
    ["Existing School", enquiry.existingSchool],
    ["Grade Interested In", enquiry.gradeInterestedIn],
    ["Academic Year", enquiry.academicYearOfInterest],
    ["Focus of Enquiry", enquiry.focusOfEnquiry],
    ["Additional Inquiries", enquiry.additionalInquiries],
  ];

  const subjectName = String(enquiry.fullName || "Parent").replace(
    /[\r\n]+/g,
    " "
  );

  const { html, attachments } = renderEmail({
    tag: "New Enquiry",
    title: "New Admission Enquiry Received",
    banner: "enquiry",
    content: `
      ${paragraph(
        `A new prospective student enquiry has been submitted through the ${SCHOOL_NAME} website.`
      )}
      ${detailsBox("Enquiry Details", rows)}
      <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:12px;color:#9aa0ad;">
        This is an automated notification from ${SCHOOL_NAME}. Replying will reach the parent directly.
      </p>
    `,
  });

  const result = await transporter.sendMail({
    from: fromAddress(),
    to: adminEmail,
    replyTo: enquiry.email,
    subject: `New Admission Enquiry - ${subjectName}`,
    attachments,
    html,
  });

  return { success: true, messageId: result.messageId };
};

// ------------------------------------------
// CONTACT / VISIT ENQUIRY CUSTOMER EMAIL
// ------------------------------------------

export const sendContactConfirmationEmail = async (contact) => {
  try {
    if (!contact?.email) {
      console.error("Customer contact confirmation failed: No email recipient found.");
      return;
    }

    assertEmailConfig();

    const firstName = String(contact.fullName || "there").trim().split(" ")[0];

    const preferredDate = contact.preferredDate
      ? new Date(contact.preferredDate).toLocaleDateString("en-IN", {
          timeZone: "Asia/Kolkata",
        })
      : "Not provided";

    const summaryRows = [
      ["Full Name", contact.fullName],
      ["Email", contact.email],
      ["Phone", `${contact.countryCode || "+91"} ${contact.phone || ""}`],
      ["Anticipated Grade Level", contact.anticipatedGradeLevel],
      ["Preferred Date", preferredDate],
      ["Preferred Window", contact.preferredWindow],
      ["Discussion Areas", contact.discussionAreas],
    ];

    const { html, attachments } = renderEmail({
      tag: "Visit Request Received",
      title: `Thank you, ${firstName}!`,
      banner: "enquiry",
      content: `
        ${paragraph(
          `Thank you for your interest in ${SCHOOL_NAME}. We have successfully received your visit and discovery consultation request. Our Admissions &amp; Secretariat Office will review your request and get in touch shortly.`
        )}
        ${detailsBox("Your Consultation Details", summaryRows)}
        <p style="margin:0 0 20px;font-family:${FONT_BODY};font-size:12.5px;color:${BRAND.muted};font-style:italic;">
          * Note: Submitting this form registers your request; our team will confirm the final meeting schedule with you.
        </p>
        <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:14px;line-height:1.7;color:${BRAND.body};">
          Warm regards,<br/>
          <b style="color:${BRAND.primary};">${SCHOOL_NAME} Admissions Directorate</b>
        </p>
      `,
    });

    const result = await transporter.sendMail({
      from: fromAddress(),
      to: contact.email.trim(),
      replyTo: process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER,
      subject: `Visit & Consultation Enquiry Received - ${SCHOOL_NAME}`,
      attachments,
      html,
    });

    console.log("Customer contact confirmation mail delivered:", result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error("Failed to send customer contact confirmation:", error);
    throw error;
  }
};

// ------------------------------------------
// CONTACT / VISIT ENQUIRY ADMIN EMAIL
// ------------------------------------------

export const sendContactNotificationEmail = async (contact) => {
  assertEmailConfig();

  const adminEmail = process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER;
  if (!adminEmail) {
    throw new Error("Admin notification email is not configured");
  }

  const preferredDate = contact.preferredDate
    ? new Date(contact.preferredDate).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
      })
    : "Not provided";

  const rows = [
    ["Full Name", contact.fullName],
    ["Email", contact.email],
    ["Phone", `${contact.countryCode || "+91"} ${contact.phone || ""}`],
    ["Anticipated Grade Level", contact.anticipatedGradeLevel],
    ["Preferred Date", preferredDate],
    ["Preferred Window", contact.preferredWindow],
    ["Discussion Areas", contact.discussionAreas],
    ["Status", contact.status || "Pending"],
  ];

  const subjectName = String(contact.fullName || "Visitor").replace(
    /[\r\n]+/g,
    " "
  );

  const { html, attachments } = renderEmail({
    tag: "New Visit Enquiry",
    title: "New Visit Enquiry Received",
    banner: "enquiry",
    content: `
      ${paragraph(
        `A new visit enquiry has been submitted through the ${SCHOOL_NAME} website.`
      )}
      ${detailsBox("Visit Enquiry Details", rows)}
      <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:12px;color:#9aa0ad;">
        Please review this enquiry and contact the visitor. Replying to this email reaches the customer.
      </p>
    `,
  });

  const result = await transporter.sendMail({
    from: fromAddress(),
    to: adminEmail,
    replyTo: contact.email,
    subject: `New Visit Enquiry - ${subjectName} | ${SCHOOL_NAME}`,
    attachments,
    html,
  });

  return { success: true, messageId: result.messageId };
};

// ------------------------------------------
// JOB APPLICATION CONFIRMATION EMAIL
// ------------------------------------------

export const sendJobApplicationConfirmationEmail = async (application) => {
  if (!application?.email) {
    throw new Error("Applicant email is required");
  }

  assertEmailConfig();

  const rows = [
    ["Application Number", application.applicationNumber],
    ["Position", application.jobTitle],
    ["Status", application.status || "Applied"],
  ];

  const { html, attachments } = renderEmail({
    tag: "Application Received",
    title: "Application Received Successfully",
    banner: "enquiry",
    content: `
      ${paragraph(`Dear ${esc(application.applicantName)},`)}
      ${paragraph(
        `Thank you for applying for the <strong style="color:${BRAND.primary};">${esc(
          application.jobTitle
        )}</strong> position at ${SCHOOL_NAME}.`
      )}
      ${detailsBox("Your Application Details", rows)}
      ${paragraph(
        "Our recruitment team will review your application and contact you if shortlisted."
      )}
      <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:14px;line-height:1.7;color:${BRAND.body};">
        Best regards,<br/>
        <b style="color:${BRAND.primary};">Recruitment Directorate, ${SCHOOL_NAME}</b>
      </p>
    `,
  });

  const mailOptions = {
    from: fromAddress(),
    to: application.email,
    subject: `Application Received - ${application.jobTitle} | ${SCHOOL_NAME}`,
    attachments,
    html,
  };

  return transporter.sendMail(mailOptions);
};

// ------------------------------------------
// JOB APPLICATION ADMIN NOTIFICATION EMAIL
// ------------------------------------------

export const sendJobApplicationNotificationEmail = async (
  application,
  resumeFiles = []
) => {
  const adminEmail = process.env.ADMIN_NOTIFY_EMAIL || process.env.EMAIL_USER;
  if (!adminEmail) {
    throw new Error("Admin notification email is not configured");
  }

  assertEmailConfig();

  // Resume / CV attach (multer memoryStorage buffer)
  const safeName = String(application.applicantName || "Applicant").replace(
    /[^a-zA-Z0-9_-]+/g,
    "_"
  );

  const resumeAttachments = [];
  resumeFiles.forEach((file, index) => {
    if (!file?.buffer) return;

    resumeAttachments.push({
      filename:
        file.originalname ||
        `${safeName}_Resume${resumeFiles.length > 1 ? `_${index + 1}` : ""}.pdf`,
      content: file.buffer,
      contentType: file.mimetype,
    });
  });

  const rows = [
    ["Candidate", application.applicantName],
    ["Role", application.jobTitle],
    ["Application Number", application.applicationNumber],
    ["Email", application.email],
    ["Phone", application.phoneNumber],
  ];

  const { html, attachments } = renderEmail({
    tag: "New Application",
    title: "New Job Application Received",
    banner: "enquiry",
    extraAttachments: resumeAttachments,
    content: `
      ${detailsBox("Candidate Details", rows)}
      <p style="margin:0 0 22px;font-family:${FONT_BODY};font-size:14px;color:${BRAND.body};">
        Resume / CV is attached to this email.
      </p>
    `,
  });

  const mailOptions = {
    from: fromAddress(),
    to: adminEmail,
    replyTo: application.email,
    subject: `New Job Application - ${application.applicantName} | ${application.applicationNumber}`,
    attachments,
    html,
  };

  return transporter.sendMail(mailOptions);
};