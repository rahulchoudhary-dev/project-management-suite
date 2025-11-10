import { UserPlus, Mail, Activity } from 'lucide-react';

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

export const INPUT_FIELDS = [
  {
    name: 'name',
    placeholder: 'Full name',
    icon: UserPlus,
    type: 'text',
  },
  {
    name: 'email',
    placeholder: 'Email',
    icon: Mail,
    type: 'email',
  },
];

export const ERROR_ICON = Activity;
