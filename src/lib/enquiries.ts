import "server-only";
import crypto from "crypto";
import { mutate, readAll } from "@/lib/store";
import type { EnquiryInput } from "@/lib/validations";

export type EnquiryRecord = Omit<EnquiryInput, "website"> & {
  id: string;
  reference: string;
  createdAt: string;
  status: "NEW" | "IN_PROGRESS" | "CLOSED";
  ipHash: string;
};

export async function saveEnquiry(input: EnquiryInput, ip: string): Promise<EnquiryRecord> {
  const { website: _hp, ...data } = input;
  void _hp;
  const rec: EnquiryRecord = {
    ...data,
    id: crypto.randomUUID(),
    reference: `ENQ-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "NEW",
    ipHash: crypto.createHash("sha256").update(`${ip}|${process.env.APP_SECRET ?? "dev"}`).digest("hex").slice(0, 16),
  };
  await mutate<EnquiryRecord, void>("enquiries", (rows) => void rows.push(rec));
  return rec;
}
export const listEnquiries = () => readAll<EnquiryRecord>("enquiries");
