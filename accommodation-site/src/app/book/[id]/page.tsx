import { accommodations } from "@/lib/data";
import BookClient from "./BookClient";

export function generateStaticParams() {
  return accommodations.map((a) => ({ id: a.id }));
}

export default function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <BookClient params={params} />;
}
