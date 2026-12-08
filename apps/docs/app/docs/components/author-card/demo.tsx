'use client';

import { AuthorCard, Section } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Full byline"
        preview={
          <Section padding="lg" className="rounded-lg">
            <div className="mx-auto max-w-md">
              <AuthorCard
                name="Ada Lovelace"
                role="Senior editor"
                bio="Writes about computing history, analytical engines and the people who built them."
                href="/authors/ada"
                links={[
                  { href: 'https://x.com/ada', label: 'X profile' },
                  { href: 'https://github.com/ada', label: 'GitHub profile' },
                ]}
              />
            </div>
          </Section>
        }
        code={`<AuthorCard
  name="Ada Lovelace"
  role="Senior editor"
  bio="Writes about computing history and analytical engines."
  avatarSrc="/authors/ada.png"
  href="/authors/ada"
  links={[{ href: "https://x.com/ada", label: "X profile" }]}
/>`}
        usage={`// avatarSrc is optional — initials render while the image loads
// and whenever it is missing or fails.
// Only the name links when href is set; social links stay separate.`}
        types={`type AuthorCardProps = {
  name: string;
  role?: string;
  bio?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  href?: string;
  links?: SocialLink[];
  linkComponent?: React.ElementType;
  linkHrefProp?: 'href' | 'to';
  variant?: 'card' | 'plain';
};`}
      />
      <DemoCard
        title="Plain variant"
        preview={
          <div className="w-full max-w-md">
            <AuthorCard
              name="Grace Hopper"
              role="Compiler pioneer"
              bio="Naval rear admiral, computer scientist and naming legend."
              variant="plain"
            />
          </div>
        }
        code={`<AuthorCard
  variant="plain"
  name="Grace Hopper"
  role="Compiler pioneer"
  bio="Naval rear admiral, computer scientist and naming legend."
/>`}
        usage={`// variant="plain" drops the Card surface for tight layouts —
// author indexes, footers and inline bylines.`}
      />
    </>
  );
}
