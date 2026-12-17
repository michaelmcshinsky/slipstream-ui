import { Avatar, AvatarFallback, AvatarGroup } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const PEOPLE = [
  { initials: 'AL', name: 'Ada Lovelace' },
  { initials: 'MK', name: 'Mae Jemison' },
  { initials: 'JS', name: 'James Smith' },
  { initials: 'RD', name: 'Rosa Diaz' },
  { initials: 'TP', name: 'Toni Park' },
  { initials: 'CW', name: 'Clara Wu' },
];

function PersonAvatar({ initials }: { initials: string }) {
  return (
    <Avatar>
      <AvatarFallback className="bg-primary/10 text-primary-ink">{initials}</AvatarFallback>
    </Avatar>
  );
}

export default function Demo() {
  return (
    <>
      <DemoCard
        title="Project members"
        preview={
          <AvatarGroup aria-label="Project members" max={4}>
            {PEOPLE.map((person) => (
              <PersonAvatar key={person.initials} initials={person.initials} />
            ))}
          </AvatarGroup>
        }
        code={`import { Avatar, AvatarFallback, AvatarGroup } from '@slipstream-ui/core'

<AvatarGroup aria-label="Project members" max={4}>
  {members.map((person) => (
    <Avatar key={person.id}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  ))}
</AvatarGroup>`}
        usage={`// max counts the bubble too: 3 faces + a +3 bubble at max={4}.
// Pass aria-label (or use the label prop) so the group is named before
// its people; the bubble announces "and 3 more" to screen readers.`}
      />

      <DemoCard
        title="Small team, no overflow"
        preview={
          <AvatarGroup aria-label="Design leads">
            {PEOPLE.slice(0, 3).map((person) => (
              <PersonAvatar key={person.initials} initials={person.initials} />
            ))}
          </AvatarGroup>
        }
        code={`<AvatarGroup aria-label="Design leads">
  {leads.map((person) => (
    <Avatar key={person.id}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  ))}
</AvatarGroup>`}
        usage="// When the list fits inside max, every avatar renders and no bubble appears."
      />

      <DemoCard
        title="Collapsed reviewers"
        preview={
          <AvatarGroup aria-label="Reviewers" max={3}>
            {PEOPLE.map((person) => (
              <PersonAvatar key={person.initials} initials={person.initials} />
            ))}
          </AvatarGroup>
        }
        code={`<AvatarGroup aria-label="Reviewers" max={3}>
  {reviewers.map((person) => (
    <Avatar key={person.id}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  ))}
</AvatarGroup>`}
        usage="// Two faces + a +4 bubble; use max={1} to show the bubble only."
      />
    </>
  );
}
