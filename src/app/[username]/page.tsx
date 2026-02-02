import { PublicBioView } from "@/components/PublicBioView";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

interface Props {
  params: Promise<{
    username: string;
  }>;
}

export default async function BioPage({ params }: Props) {
  const { username } = await params;

  // We use server-side fetch for the initial data to help with SEO
  const bio = await db.bio.findUnique({
    where: { username },
    include: {
      categories: {
        include: {
          products: {
            orderBy: { order: "asc" },
          },
        },
        orderBy: { order: "asc" },
      },
    },
  });

  if (!bio) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <PublicBioView bio={bio} />
    </main>
  );
}
