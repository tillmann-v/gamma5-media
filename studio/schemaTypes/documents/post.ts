import {defineArrayMember, defineField, defineType} from 'sanity'
import {ComposeIcon} from '@sanity/icons/Compose'

import {shareImageField} from '../fields/shareImage'

const altField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  validation: (rule) => rule.required().warning('Describe the image for screen readers'),
})

const linkAnnotation = defineArrayMember({
  name: 'link',
  type: 'object',
  title: 'Link',
  fields: [
    defineField({
      name: 'href',
      title: 'URL',
      type: 'url',
      description: 'https://…, mailto:…, tel:… or a page on this site like /work',
      validation: (rule) =>
        rule.required().uri({scheme: ['https', 'http', 'mailto', 'tel'], allowRelative: true}),
    }),
  ],
})

export const postType = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  icon: ComposeIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'details', title: 'Details'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      description: 'Used in the page address: /blog/<slug>',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Subtitle',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'One or two sentences under the title. Also used in search results.',
      validation: (rule) => rule.required().max(240).warning('Keep it under 240 characters'),
    }),
    defineField({
      name: 'cover',
      title: 'Cover image',
      type: 'image',
      group: 'content',
      description: 'Shown on the card and at the top of the post. Landscape 16:9 works best.',
      options: {hotspot: true},
      fields: [altField],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      type: 'array',
      group: 'content',
      description: '“Heading” blocks make up the table of contents.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Paragraph', value: 'normal'},
            {title: 'Heading', value: 'h2'},
            {title: 'Subheading', value: 'h3'},
          ],
          lists: [
            {title: 'Bullets', value: 'bullet'},
            {title: 'Numbers', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [linkAnnotation],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [altField, defineField({name: 'caption', type: 'string'})],
        }),
        defineArrayMember({
          name: 'youtube',
          title: 'YouTube video',
          type: 'object',
          fields: [
            defineField({
              name: 'url',
              title: 'YouTube link',
              type: 'url',
              validation: (rule) =>
                rule
                  .required()
                  .uri({scheme: ['https']})
                  .custom((value?: string) =>
                    !value || /(?:youtube\.com|youtu\.be)\//.test(value)
                      ? true
                      : 'Paste a link to a video on YouTube.',
                  ),
            }),
            defineField({name: 'caption', type: 'string'}),
          ],
          preview: {select: {title: 'caption', subtitle: 'url'}},
        }),
        defineArrayMember({
          name: 'quote',
          type: 'object',
          fields: [
            defineField({name: 'text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
            defineField({name: 'author', type: 'string'}),
            defineField({name: 'role', title: 'Author role', type: 'string'}),
          ],
          preview: {select: {title: 'text', subtitle: 'author'}},
        }),
        defineArrayMember({
          name: 'callout',
          type: 'object',
          description: 'A highlighted note with an optional button.',
          fields: [
            defineField({name: 'text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
            defineField({name: 'linkLabel', title: 'Button label', type: 'string'}),
            defineField({
              name: 'href',
              title: 'Button link',
              type: 'url',
              validation: (rule) => rule.uri({scheme: ['https', 'http'], allowRelative: true}),
            }),
          ],
          preview: {select: {title: 'text'}, prepare: ({title}) => ({title, subtitle: 'Callout'})},
        }),
        defineArrayMember({
          name: 'table',
          title: 'Table',
          type: 'object',
          description: 'The first row is rendered as the table header.',
          fields: [
            defineField({
              name: 'caption',
              title: 'Caption (optional)',
              type: 'string',
            }),
            defineField({
              name: 'rows',
              title: 'Rows',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'tableRow',
                  title: 'Row',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'cells',
                      title: 'Cells',
                      type: 'array',
                      of: [defineArrayMember({type: 'string'})],
                      validation: (rule) => rule.required().min(1),
                    }),
                  ],
                  preview: {
                    select: {cells: 'cells'},
                    prepare: ({cells}) => ({
                      title: Array.isArray(cells) ? cells.join(' | ') : 'Empty row',
                    }),
                  },
                }),
              ],
              validation: (rule) => rule.required().min(2),
            }),
          ],
          preview: {
            select: {caption: 'caption', rows: 'rows'},
            prepare: ({caption, rows}) => ({
              title: caption || (Array.isArray(rows) && rows[0]?.cells ? rows[0].cells.join(' · ') : 'Table'),
              subtitle: `Table (${Array.isArray(rows) ? rows.length : 0} rows)`,
            }),
          },
        }),
        defineArrayMember({
          name: 'faq',
          title: 'FAQ Accordion',
          type: 'object',
          description: 'Collapsible questions and answers. Also generates FAQPage schema for Google and AI search.',
          fields: [
            defineField({
              name: 'items',
              title: 'Questions & Answers',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'faqItem',
                  title: 'Question',
                  type: 'object',
                  fields: [
                    defineField({name: 'question', type: 'string', validation: (rule) => rule.required()}),
                    defineField({name: 'answer', type: 'text', rows: 3, validation: (rule) => rule.required()}),
                  ],
                  preview: {select: {title: 'question', subtitle: 'answer'}},
                }),
              ],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: {items: 'items'},
            prepare: ({items}) => ({
              title: 'FAQ Accordion',
              subtitle: `${Array.isArray(items) ? items.length : 0} questions`,
            }),
          },
        }),
      ],
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'category',
      type: 'string',
      group: 'details',
      description: 'The small label above the title, e.g. Blog, Guide, Behind the scenes.',
      initialValue: 'Blog',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication date',
      type: 'date',
      group: 'details',
      description: 'Shown on the post. Newer posts come first.',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      type: 'string',
      group: 'details',
      placeholder: 'The GAMMA5 team',
    }),
    defineField({
      name: 'authorRole',
      title: 'Author role',
      type: 'string',
      group: 'details',
      placeholder: 'Co-founder, GAMMA5 Media',
    }),
    defineField({
      name: 'authorAvatar',
      title: 'Author photo',
      type: 'image',
      group: 'details',
      description: 'Square portrait shown as a circular avatar next to the author name.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'linkLabel',
      title: 'Card link text',
      type: 'string',
      group: 'details',
      placeholder: 'Read more',
      description: 'For example: Read more, Watch now, Learn more.',
      validation: (rule) => rule.max(24),
    }),

    shareImageField({group: 'seo'}),
  ],
  orderings: [
    {title: 'Newest first', name: 'newest', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', category: 'category', date: 'publishedAt', media: 'cover'},
    prepare: ({title, category, date, media}) => ({
      title,
      subtitle: [category, date].filter(Boolean).join(' · '),
      media,
    }),
  },
})
