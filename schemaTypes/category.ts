import {defineType, defineField} from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'object',
      fields: [
        defineField({
          name: 'en',
          title: 'English',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({name: 'es', title: 'Español', type: 'string'}),
      ],
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title.en'},
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'video',
      type: 'string',
    }),
  ],
  preview: {
    select: {en: 'title.en', es: 'title.es'},
    prepare({en, es}) {
      return {title: en || es || 'Untitled category'}
    },
  },
})
