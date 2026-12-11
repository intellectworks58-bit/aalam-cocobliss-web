// Google Apps Script Web App Endpoint for Leads
// IMPORTANT: Must be a Web App URL ending in /exec (https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec),
// NOT a /macros/library/d/... URL.
export const GOOGLE_SCRIPT_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL?.trim() ||
  "https://script.google.com/macros/s/AKfycbzk6oRRUwWvalI9NBjJ6HZ9_y5HRi1meuBnRifAYcmZaJaslNFrhrvuwM3tYT7ebxSH/exec";

export interface LeadData {
  id?: string;
  name: string;
  phone: string;
  city?: string;
  project?: string;
  plotInterest?: string;
  notes?: string;
  source?: string;
}

/**
 * Submits lead data directly to Google Sheets via Google Apps Script Web App.
 */
export async function submitLead(
  leadData: LeadData
): Promise<{ success: boolean; error?: unknown }> {
  const projectName = leadData.project?.trim() || "";

  const payload = {
    brand: "AALAM & Coco Bliss",
    id: leadData.id?.trim() || "",
    name: leadData.name?.trim() || "",
    phone: leadData.phone?.trim() || "",
    city: leadData.city?.trim() || "",
    project: projectName,
    plotInterest: leadData.plotInterest?.trim() || "",
    notes: leadData.notes?.trim() || "",
    source: leadData.source
      ? projectName && !leadData.source.includes(projectName)
        ? `${leadData.source} - ${projectName}`
        : leadData.source
      : projectName || "Website Enquiry",
    pageUrl: typeof window !== "undefined" ? window.location.href : "",
    timestamp: new Date().toISOString(),
  };

  if (GOOGLE_SCRIPT_URL.includes("/macros/library/")) {
    console.error(
      "Invalid GOOGLE_SCRIPT_URL: /macros/library/ URLs do not trigger doPost(). Deploy as a Web App and use the /macros/s/.../exec URL."
    );
    return {
      success: false,
      error: new Error("Invalid Google Apps Script Web App URL"),
    };
  }

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to submit lead:", error);
    return { success: false, error };
  }
}
