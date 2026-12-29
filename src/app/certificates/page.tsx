
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  ShieldCheck,
  FileDown,
  Calendar,
  Hash,
  User,
  BookOpen,
  ExternalLink,
} from "lucide-react";

interface Certificate {
  id: string;
  verificationCode: string;
  courseName: string;
  studentName: string;
  issueDate: string;
  grade: string;
  hours: number;
}

const CERTIFICATES_DATA: Certificate[] = [
  {
    id: "cert-1",
    verificationCode: "MD-2026-PY-8841",
    courseName: "أساسيات البرمجة وحل المشكلات بـ Python",
    studentName: "هديل القاسم",
    issueDate: "15 ديسمبر 2026",
    grade: "ممتاز (98%)",
    hours: 14,
  },
  {
    id: "cert-2",
    verificationCode: "MD-2026-FE-5520",
    courseName: "تطوير واجهات الويب الحديثة",
    studentName: "هديل القاسم",
    issueDate: "20 ديسمبر 2026",
    grade: "جيد جداً (92%)",
    hours: 18,
  },
];

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function downloadCertificatePdf(cert: Certificate) {
  const lines = [
    "MADAR CODE LEARNING PLATFORM - CERTIFICATE",
    `Student Name: ${cert.studentName}`,
    `Course: ${cert.courseName}`,
    `Issue Date: ${cert.issueDate}`,
    `Grade: ${cert.grade}`,
    `Hours: ${cert.hours}`,
    `Verification Code: ${cert.verificationCode}`,
  ];

  const textStream = [
    "BT",
    "/F1 16 Tf",
    "60 700 Td",
    `(${escapePdfText(lines[0])}) Tj`,
    "0 -40 Td",
    "/F1 12 Tf",
    ...lines.slice(1).flatMap((line) => [
      `(${escapePdfText(line)}) Tj`,
      "0 -26 Td",
    ]),
    "ET",
  ].join("\n");

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    `5 0 obj << /Length ${textStream.length} >> stream\n${textStream}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += `${obj}\n`;
  }

  const xrefStart = pdf.length;

  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";

  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }

  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `certificate-${cert.verificationCode}.pdf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export default function CertificatesPage() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownloadPdf = (cert: Certificate) => {
    setDownloadingId(cert.id);
    downloadCertificatePdf(cert);
    setTimeout(() => setDownloadingId(null), 600);
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F7F1E5] text-[#28332B] py-12 px-4 sm:px-6 lg:px-8 font-sans"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E1D8BC] border border-[#B8B99A] text-[#53634C] text-sm font-semibold">
              <Award className="w-4 h-4" />
              الشهادات المعتمدة
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#28332B]">
              شهاداتي بعد إكمال الدورات
            </h1>

            <p className="text-[#53634C] max-w-2xl text-base">
              عرض الشهادات الصادرة لك مع بيانات الدورة، تاريخ الإصدار، رقم التحقق،
              وإمكانية تحميلها بصيغة PDF.
            </p>
          </div>

          <Link
            href="/certificates/verify"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#28332B] hover:bg-[#53634C] text-[#F7F1E5] text-sm font-semibold transition-colors shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            الانتقال إلى صفحة التحقق من الشهادة
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATES_DATA.map((cert) => (
            <article
              key={cert.id}
              className="bg-[#E1D8BC] border border-[#B8B99A] rounded-2xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="h-2 bg-[#53634C]" />

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-[#F7F1E5] border border-[#B8B99A] text-[#28332B]">
                        <BookOpen className="w-6 h-6" />
                      </div>

                      <div>
                        <p className="text-xs text-[#53634C] font-medium">
                          اسم الدورة
                        </p>
                        <h2 className="font-bold text-lg text-[#28332B]">
                          {cert.courseName}
                        </h2>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-[#F7F1E5] border border-[#B8B99A] text-[#28332B] text-xs font-semibold shrink-0">
                      {cert.grade}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-[#F7F1E5]/75 rounded-xl p-4 border border-[#B8B99A]/70">
                    <div className="flex items-center gap-2 text-[#53634C]">
                      <User className="w-4 h-4 text-[#879477] shrink-0" />
                      <span>
                        الطالب:{" "}
                        <strong className="text-[#28332B]">
                          {cert.studentName}
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[#53634C]">
                      <Calendar className="w-4 h-4 text-[#879477] shrink-0" />
                      <span>
                        الإصدار:{" "}
                        <strong className="text-[#28332B]">
                          {cert.issueDate}
                        </strong>
                      </span>
                    </div>

                    <div className="sm:col-span-2 flex items-center gap-2 text-[#53634C] pt-1 border-t border-[#B8B99A]/50">
                      <Hash className="w-4 h-4 text-[#879477] shrink-0" />
                      <span>رقم التحقق:</span>
                      <span className="font-mono font-bold text-[#28332B]">
                        {cert.verificationCode}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(cert)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#28332B] hover:bg-[#53634C] text-[#F7F1E5] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    {downloadingId === cert.id
                      ? "جاري التحميل..."
                      : "تحميل الشهادة بصيغة PDF"}
                  </button>

                  <Link
                    href={`/certificates/verify?code=${encodeURIComponent(
                      cert.verificationCode
                    )}`}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F7F1E5] hover:bg-[#B8B99A]/40 border border-[#B8B99A] text-[#28332B] text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    التحقق من الشهادة
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
