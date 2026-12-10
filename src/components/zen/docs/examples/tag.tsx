'use client';

import { useState } from 'react';
import { Tag } from '@/components/zen/atoms/Tag/Tag';
import { TextField } from '@/components/zen/molecules/Input/Input';
import { IconMarkerPin01Solid, IconCpuChipLine, IconTagLine } from '@/components/zen/atoms/Icon/icons';

export function Demo() {
  const [skills, setSkills] = useState(['Figma', 'Design System', 'Prototype']);
  const [draft, setDraft] = useState('');
  const add = () => {
    const v = draft.trim();
    if (v && !skills.includes(v)) setSkills([...skills, v]);
    setDraft('');
  };
  return (
    <div className="flex w-full max-w-md flex-col gap-3" data-id="profile-skills">
      <TextField
        label="Kỹ năng"
        placeholder="Gõ rồi nhấn Enter"
        helpText="Tối đa 8 kỹ năng"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
        dataId="profile-skills-input"
      />
      <div className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <Tag key={s} onRemove={() => setSkills((p) => p.filter((x) => x !== s))} dataId={`profile-skills-${s}`}>{s}</Tag>
        ))}
      </div>
    </div>
  );
}

export function Themes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Tag>Text-Only</Tag>
      <Tag icon={IconMarkerPin01Solid}>Quận 1</Tag>
      <Tag photo="/zen/avatars/5.jpg">Thảo Vy</Tag>
      <Tag icon={IconCpuChipLine} onRemove={() => {}}>Chip A18 Pro</Tag>
      <Tag size="sm" icon={IconTagLine}>small</Tag>
      <Tag size="sm" photo="/zen/avatars/8.jpg" onRemove={() => {}}>Hoàng</Tag>
    </div>
  );
}

export function States() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Tag>Default</Tag>
      <Tag onRemove={() => {}}>Hover / Tab vào</Tag>
      <Tag disabled onRemove={() => {}}>Disabled</Tag>
      <Tag error onRemove={() => {}}>Error</Tag>
    </div>
  );
}
