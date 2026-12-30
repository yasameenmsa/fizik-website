import { notFound } from "next/navigation";
import { ConditionView } from "@/components/condition/ConditionView";
import { CONDITIONS } from "@/lib/data";

export default async function ConditionPage({
  params,
}: {
  params: Promise<{ condition: string }>;
}) {
  const { condition: slug } = await params;
  const condition = CONDITIONS.find((c) => c.slug === slug && !c.bookingOnly);
  if (!condition) notFound();
  return <ConditionView condition={condition} />;
}
