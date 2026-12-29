
"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";

const KNOWN_CODES: Record<
  string,
  { studentName: string; courseName: string; issueDate: string }
> = {
  "MD-2026-PY-8841": {
    studentName: "هديل القاسم",
    courseName: "أساسيات البرمجة وحل المشكلات بـ Python",
    issueDate: "15 ديسمبر 2026",
  },
  "MD-2026-FE-5520": {
    studentName: "هديل القاسم",
    courseName: "تطوير واجهات الويب الحديثة",
    issueDate: "20 ديسمبر 2026",
  },
};

function VerifyContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") ?? "";

  const [code, setCode] = useState(initialCode);
  const [checkedCode, setCheckedCode] = useState(
    initialCode.trim().toUpperCase()
  );

  const record = checkedCode ? KNOWN_CODES[checkedCode] : undefined;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCheckedCode(code.trim().toUpperCase());
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F7F1E5] text-[#28332B] py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#53634C] hover:text-[#28332B]"
        >
          <ArrowRight className="w-4 h-4" />
          العودة إلى شهاداتي
        </Link>

        <div className="bg-[#E1D8BC] border border-[#B8B99A] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#28332B] text-[#F7F1E5]">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">
                التحقق من صحة الشهادة
              </h1>
              <p className="text-sm text-[#53634C]">
                أدخل رقم التحقق للتأكد من اعتماد الشهادة.
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#53634C] absolute right-3.5 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="مثال: MD-2026-PY-8841"
                className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#F7F1E5] border border-[#B8B99A] focus:outline-none focus:ring-2 focus:ring-[#53634C]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#28332B] hover:bg-[#53634C] text-[#F7F1E5] font-semibold cursor-pointer"
            >
              تحقق
            </button>
          </form>

          {checkedCode && record && (
            <div className="p-4 rounded-xl bg-[#F7F1E5] border border-[#879477] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#53634C] shrink-0 mt-0.5" />

              <div className="text-sm space-y-1">
                <p className="font-bold">
                  الشهادة صحيحة ومعتمدة
                </p>
                <p>الاسم: {record.studentName}</p>
                <p>الدورة: {record.courseName}</p>
                <p>تاريخ الإصدار: {record.issueDate}</p>
              </div>
            </div>
          )}

          {checkedCode && !record && (
            <div className="p-4 rounded-xl bg-[#F7F1E5] border border-red-300 text-red-800 flex items-center gap-2 text-sm">
              <XCircle className="w-5 h-5 shrink-0" />
              <span>
                لم يتم العثور على شهادة مطابقة لرقم التحقق المدخل.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VerifyCertificatePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center">
          جاري التحميل...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
