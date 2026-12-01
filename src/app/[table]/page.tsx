import { redirect } from "next/navigation";

export default async function TableIndexPage({
  params,
}: {
  params: Promise<{ table: string }>;
}) {
  const { table } = await params;
  redirect(`/${table}/welcome`);
}
