'use client';

import { TeamGrid } from '@slipstream-ui/core';
import { DemoCard } from '@/components/demo-card';

const members = [
  {
    name: 'Ada Lovelace',
    role: 'CTO',
    bio: 'Built the first compiler and wrote the first algorithm.',
    avatarSrc: '/avatar.jpg',
    social: [{ href: 'https://github.com', label: 'GitHub' }],
  },
  {
    name: 'Grace Hopper',
    role: 'VP Engineering',
    bio: 'Popularized the term "debugging" and led the COBOL effort.',
    href: '/team/grace',
    social: [{ href: 'https://github.com', label: 'GitHub' }],
  },
  {
    name: 'Katherine Johnson',
    role: 'Head of Analytics',
    bio: 'Verified the trajectories that carried Apollo 11 to the Moon.',
  },
];

export default function Demo() {
  return (
    <DemoCard
      title="Three members"
      code={`<TeamGrid
  members={[
    { name: 'Ada Lovelace', role: 'CTO', bio: 'Built the first compiler.', avatarSrc: '/ada.jpg', href: '/team/ada', social: [{ href: 'https://github.com/ada', label: 'GitHub' }] },
    { name: 'Grace Hopper', role: 'VP Engineering' },
  ]}
  columns={3}
/>`}
      preview={<TeamGrid members={members} columns={3} />}
    />
  );
}
