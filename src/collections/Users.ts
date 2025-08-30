import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    // Email added by default
    // Add more fields as needed
    {
      name: 'bio',
      type: 'richText',
      label: 'Bio',
      admin: {
        components: {
          Description: '@/components/UserBioDescription',
        }
      }
    }
  ],
}
