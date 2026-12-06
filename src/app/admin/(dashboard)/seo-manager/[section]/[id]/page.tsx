import Link from "next/link";
import { notFound } from "next/navigation";
import { sectionByAdminSlug } from "@/lib/seo/entity-registry";
import { getEntitySeoForEdit } from "@/lib/entity-seo";
import { EntitySeoEditor } from "./entity-seo-editor";

export default async function SeoEntityEditPage({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}) {
  const { section: adminSlug, id } = await params;
  const section = sectionByAdminSlug(adminSlug);
  if (!section) notFound();

  let data;
  try {
    data = await getEntitySeoForEdit(section.type, id);
  } catch {
    notFound();
  }

  return (
    <div>
      <p style={{ marginTop: 0 }}>
        <Link href={`/admin/seo-manager/${adminSlug}`}>← {section.label}</Link>
      </p>
      <h1 style={{ marginTop: 0 }}>{data.entity.title.en}</h1>
      <p style={{ color: "var(--admin-text-muted)", fontSize: 14, marginTop: -8, marginBottom: 20 }}>
        {data.previewUrl}
      </p>
      <EntitySeoEditor
        adminSlug={adminSlug}
        id={id}
        initialSeo={data.seo}
        previewUrl={data.previewUrl}
        fallbackTitle={data.entity.title}
      />
    </div>
  );
}
