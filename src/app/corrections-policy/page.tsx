import type { Metadata } from 'next';
import { PortalShell } from '@/components/PortalShell';
import { Breadcrumb } from '@/components/Breadcrumb';
import { buildMetadata } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Corrections Policy / सुधार नीति — CM Kamal Yojana Portal',
  description:
    'How upkamalyojana.online reviews, updates, and transparently corrects factual errors or outdated scheme information.',
  path: '/corrections-policy/',
  language: 'en',
});

export default function CorrectionsPolicyPage() {
  return (
    <PortalShell language="en" alternateHref="/hi/">
      <div className="container-editorial py-10 max-w-4xl">
        <Breadcrumb
          items={[
            { name: 'Home', path: '/en/' },
            { name: 'Corrections Policy', path: '/corrections-policy/' },
          ]}
        />
        <h1 className="text-3xl font-bold text-[#16324F] mb-4">Corrections Policy</h1>
        <div className="prose-editorial space-y-4">
          <p>
            Government schemes evolve through fresh orders, corrigenda, and portal launches. When a
            material fact changes or an error is identified:
          </p>
          <ul>
            <li>We verify the update against our source hierarchy.</li>
            <li>We revise the affected Hindi and English pages together.</li>
            <li>We update the <code>updatedAt</code> and verification badge on the article.</li>
            <li>Superseded guidance is clearly marked <strong>Outdated</strong> rather than silently misrepresented.</li>
          </ul>
          <p>
            To report a correction with a verifiable link, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
