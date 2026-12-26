import type { InferGetStaticPropsType, NextPage } from 'next'
import request, { gql } from 'graphql-request'
import getReadingTime from 'reading-time'
import { MetaSEO } from '@/common'
import { Post } from '@/layout/post-slug/sections'
import { withHuntsvilleVisit } from '@/resources/huntsville-visit'

const PostPage: NextPage<InferGetStaticPropsType<typeof getStaticProps>> = ({ data }) => {
  return (
    <main>
      <MetaSEO
        canonicalPath={`/post/${data.post.slug}`}
        title={`${data.post.postTitle} | Becca Travis`}
        description={`${data.post.postDescription} | Becca Travis`}
        image={data.post.postBanner.url}
        alt={data.post.postBannerAlt}
      />

      <Post data={data} />
    </main>
  )
}

export default PostPage

export async function getStaticPaths() {
  const data = await request(
    'https://us-east-1.cdn.hygraph.com/content/cl5jvxz1t27ha01ujh7na0fn3/master',
    gql`
      query {
        posts {
          slug
        }
      }
    `
  )

  const paths = data.posts.map((post: { slug: string }) => ({
    params: { slug: post.slug },
  }))

  return { paths, fallback: 'blocking' }
}

const query = gql`
  query PostBySlug($slug: String!) {
    post(where: { slug: $slug }) {
      postTitle
      postDescription
      postBanner {
        url
      }
      postBannerAlt
      postContent {
        raw
        text
      }
      createdAt
      updatedAt
      slug
      tag
    }
  }
`

type GetStaticPropsParams = {
  params: { slug: string }
}

export async function getStaticProps({ params }: GetStaticPropsParams) {
  const data = await request(
    'https://us-east-1.cdn.hygraph.com/content/cl5jvxz1t27ha01ujh7na0fn3/master',
    query,
    {
      slug: params.slug,
    }
  )

  const post = withHuntsvilleVisit(data.post)
  // Clean pasted prose in these two legacy articles, preserving link URLs and formatting.
  if (post.slug === 'welcome-to-our-new-website' || post.slug === 'deepdive') {
    post.postContent = JSON.parse(JSON.stringify(post.postContent), (key, value) => {
      if (key !== 'text' || typeof value !== 'string') return value
      return value
        .replace(/\u2060/g, '')
        .replace('chapter, The greater Huntsville', 'chapter, the greater Huntsville')
        .replace('welcome you home.Ready', 'welcome you home. Ready')
    })
  }
  const readingTime = getReadingTime(post.postContent.text).text

  return {
    props: {
      data: {
        ...data,
        post,
        readingTime,
      },
    },
  }
}
