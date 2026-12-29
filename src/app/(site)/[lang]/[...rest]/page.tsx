import { notFound } from "next/navigation";

// Ловить усі адреси, для яких немає сторінки, щоб замість стандартної 404 Next
// показати «не знайдено» сайту (../not-found.tsx) з шапкою, футером і мовою з адреси.
// Без заглушки: відповідь отримує справжній статус 404
export const instant = false;

export default function UnknownPage() {
  notFound();
}
