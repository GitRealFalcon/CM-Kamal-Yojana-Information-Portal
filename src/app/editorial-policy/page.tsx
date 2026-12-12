import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Editorial Policy / संपादकीय नीति — CM Kamal Yojana Portal',
  description:
    'Source hierarchy, verification label definitions, and build-time validation standards followed by upkamalyojana.online.',
  path: '/editorial-policy/',
  language: 'en',
});

export default function EditorialPolicyPage() {
  return (
    <PortalShell language="en" alternateHref="/hi/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home', path: '/en/' },
            { name: 'Editorial Policy', path: '/editorial-policy/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] mb-4">Editorial &amp; Verification Policy</h1>
        <div className="prose-editorial space-y-4">
          <h2>Source Hierarchy</h2>
          <ol>
            <li>Official Government Orders (GOs) &amp; gazette notifications</li>
            <li>Official Government of Uttar Pradesh portals (<code>up.gov.in</code>)</li>
            <li>CM Office official releases (<code>upcmo.up.nic.in</code>)</li>
            <li>Relevant departmental circulars</li>
            <li>Official public broadcaster press releases (e.g., Akashvani News)</li>
            <li>Established national news organizations (clearly labeled <strong>Reported</strong>)</li>
          </ol>
          <h2>Verification Labels</h2>
          <ul>
            <li><strong>Verified:</strong> Supported directly by an authoritative government source.</li>
            <li><strong>Reported:</strong> Covered by reputable media; awaiting official GO confirmation.</li>
            <li><strong>Awaiting confirmation:</strong> No authoritative document published yet.</li>
            <li><strong>Outdated:</strong> Superseded by a newer announcement or notice.</li>
          </ul>
          <p>
            Our automated build pipeline validates content schemas with Zod and blocks any item from
            carrying a <em>Verified</em> label without an approved authoritative source reference.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
