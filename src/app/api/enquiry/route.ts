import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export type EnquiryProjectChoice = "Aalam" | "Coco Bliss" | "Both Projects";

export interface EnquiryPayload {
  name: string;
  phone: string;
  project: EnquiryProjectChoice;
  city: string;
  plotInterest?: string;
  notes?: string;
}

export interface StoredEnquiry extends EnquiryPayload {
  id: string;
  createdAt: string;
}

const ALLOWED_PROJECTS = new Set<string>(["Aalam", "Coco Bliss", "Both Projects"]);

function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

function buildWhatsappUrl(enquiry: StoredEnquiry): string | undefined {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!rawNumber || rawNumber.length < 10) return undefined;

  const lines = [
    `Hello Aalam & Coco Bliss Team,`,
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Project Interest: ${enquiry.project}`,
    `City: ${enquiry.city}`,
  ];
  if (enquiry.plotInterest) {
    lines.push(`Preferred Plot: ${enquiry.plotInterest}`);
  }
  if (enquiry.notes) {
    lines.push(`Note: ${enquiry.notes}`);
  }
  lines.push(`Enquiry Ref: ${enquiry.id}`);

  return `https://wa.me/${rawNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

async function persistEnquiry(record: StoredEnquiry): Promise<void> {
  const dataDir =
    process.env.VERCEL === "1"
      ? path.join(os.tmpdir(), "aalam-coco-enquiries")
      : path.join(process.cwd(), ".data");
  const filePath = path.join(dataDir, "enquiries.json");
  await mkdir(dataDir, { recursive: true });

  let existing: StoredEnquiry[] = [];
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.unshift(record);
  await writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "follow",
        body: JSON.stringify({
          ...record,
          source: "Aalam & Coco Bliss Website",
        }),
      });
      if (!webhookRes.ok) {
        console.error(`Enquiry webhook returned ${webhookRes.status}`);
      }
    } catch (err) {
      console.error("Enquiry webhook failed:", err);
    }
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<EnquiryPayload>;
    const name = (body.name ?? "").trim();
    const rawPhone = (body.phone ?? "").trim();
    const project = (body.project ?? "").trim();
    const city = (body.city ?? "").trim();
    const plotInterest = body.plotInterest?.trim() || undefined;
    const notes = body.notes?.trim() || undefined;

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const digits = normalizePhoneDigits(rawPhone).replace(/^\+/, "");
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-to-15 digit phone number." },
        { status: 400 }
      );
    }

    if (!ALLOWED_PROJECTS.has(project)) {
      return NextResponse.json(
        { ok: false, error: "Please select Aalam, Coco Bliss, or Both Projects." },
        { status: 400 }
      );
    }

    if (city.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your city." },
        { status: 400 }
      );
    }

    const prefix =
      project === "Aalam" ? "AAL" : project === "Coco Bliss" ? "CCB" : "ANW";
    const id = `${prefix}-${Date.now().toString(36).toUpperCase()}`;
    const record: StoredEnquiry = {
      id,
      name,
      phone: rawPhone,
      project: project as EnquiryProjectChoice,
      city,
      plotInterest,
      notes,
      createdAt: new Date().toISOString(),
    };

    try {
      await persistEnquiry(record);
    } catch (storageErr) {
      console.error("Failed persisting enquiry locally:", storageErr);
    }

    const whatsappUrl = buildWhatsappUrl(record);

    return NextResponse.json({
      ok: true,
      id: record.id,
      createdAt: record.createdAt,
      project: record.project,
      city: record.city,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process enquiry request. Please check your inputs." },
      { status: 400 }
    );
  }
}
