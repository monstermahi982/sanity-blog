import {AddUserIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType, UserAvatar} from 'sanity'

export const user = defineType({
  name: 'user',
  title: 'User',
  type: 'document',
  icon: AddUserIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'name',
      },
    }),
    defineField({
      name: 'email',
      type: 'email',
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
        name: 'age',
        type: 'number'
    }),
    defineField({
      name: 'bio',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
      email: 'email',
      age: 'age'
    },
  },
})
