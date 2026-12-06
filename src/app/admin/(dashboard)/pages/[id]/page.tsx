import { notFound } from "next/navigation";
import { getPageForEdit, listPageVersions } from "@/lib/pages";
import { requireSession } from "@/lib/rbac";
import { blocksSchema } from "@/lib/blocks/schema";
import { pageSeoSchema, emptyPageSeo } from "@/lib/seo/schema";
import { PageEditor } from "./page-editor";

// Goes through /api/preview rather than linking the public path directly
// with a query param — see src/lib/pages/resolve-home-blocks.ts's top
// comment for why (Draft Mode vs. a searchParams flag that would force
// the whole public page into per-request dynamic rendering for everyone).
function previewHrefs(slug: string) {
  return {
    en: `/api/preview?slug=${encodeURIComponent(slug)}&locale=en`,
    uk: `/api/preview?slug=${encodeURIComponent(slug)}&locale=uk`,
  };
}

export default async function AdminPageEditPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireSession();
  const { id } = await params;
  const page = await getPageForEdit(id);
  if (!page) notFound();

  const versions = await listPageVersions(id);

  // The DB is the one source of truth for shape (validated on every write
  // by src/lib/pages.ts), but a defensive re-parse here means a row that
  // somehow doesn't match the current schema fails loudly with a readable
  // message instead of crashing the editor with a raw type error.
  const blocksResult = blocksSchema.safeParse(page.draftBlocks);
  const seoResult = pageSeoSchema.safeParse(page.seo ?? {});

  if (!blocksResult.success) {
    return (
      <div className="admin-error">
        This page&apos;s draft content doesn&apos;t match the current block schema and can&apos;t be
        edited here. ({blocksResult.error.issues[0]?.message})
      </div>
    );
  }

  return (
    <PageEditor
      pageId={page.id}
      slug={page.slug}
      status={page.status}
      initialBlocks={blocksResult.data}
      initialSeo={seoResult.success ? seoResult.data : emptyPageSeo}
      versions={versions}
      canEdit={user.permissions.includes("edit_pages")}
      canPublish={user.permissions.includes("publish_pages")}
      previewHrefs={previewHrefs(page.slug)}
    />
  );
}
