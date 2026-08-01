import {defineType, defineField, defineArrayMember} from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'subtitle',
      type: 'string',
    }),

    defineField({
      name: 'archived',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'categories',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
    }),

    defineField({
      name: 'video',
      type: 'string',
    }),

    defineField({
      name: 'thumbnail',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          validation: (rule) =>
            rule.required().warning('Alt text is important for SEO and accessibility'),
        }),
      ],
    }),

    defineField({
      name: 'description',
      type: 'object',
      fields: [
        defineField({name: 'en', title: 'English', type: 'text'}),
        defineField({name: 'es', title: 'Español', type: 'text'}),
      ],
    }),

    defineField({
      name: 'credits',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
            }),

            defineField({
              name: 'role',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'role',
                  fields: [
                    defineField({name: 'en', title: 'English', type: 'string'}),
                    defineField({name: 'es', title: 'Español', type: 'string'}),
                  ],
                  preview: {
                    select: {en: 'en', es: 'es'},
                    prepare({en, es}) {
                      return {title: en || es || 'Untitled role'}
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              name: 'name',
              roles: 'role',
            },
            prepare({name, roles}) {
              const roleList = (roles as Array<{en?: string; es?: string}> | undefined) ?? []
              const subtitle = roleList
                .map((role) => role.en || role.es)
                .filter(Boolean)
                .join(', ')

              return {
                title: name || 'Untitled credit',
                subtitle: subtitle || undefined,
              }
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'stills',
      type: 'array',
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          name: 'image',
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              type: 'string',
              title: 'Alternative text',
              validation: (rule) =>
                rule.required().warning('Alt text is important for SEO and accessibility'),
            }),
          ],
        }),
      ],
    }),
  ],
})
