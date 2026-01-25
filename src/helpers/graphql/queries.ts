import { graphql } from "./generated";

export const meQuery = graphql(`
  query Me {
    me {
      createdAt
      email
      id
      name
      picture
      updatedAt
      username
      bio
      banner
      bannerPosition
      bannerPositionX
      bannerPositionX
      bannerScale
      avatarPosition
      avatarPositionX
      avatarScale
    }
  }
`);

export const postQuery = graphql(`
  query Post($postId: Int!, $findLogByPostInput: FindLogByPostInput!) {
    post(id: $postId) {
      emoji
      id
      title
      updatedAt
      tags {
        id
        name
      }
      user {
        id
        name
        picture
        bio
        avatarPosition
        avatarPositionX
        avatarScale
      }
    }
    logByPost(findLogByPostInput: $findLogByPostInput) {
      totalCount
      logs {
        commentCount
        isLikedByCurrentUser
        likeCount
        content
        createdAt
        id
        updatedAt
        user {
          id
          name
          picture
          avatarPosition
          avatarPositionX
          avatarScale
        }
      }
    }
  }
`);

export const commentsQuery = graphql(`
  query CommentByLog($findCommentByLogInput: FindCommentByLogInput!) {
    commentByLog(findCommentByLogInput: $findCommentByLogInput) {
      comments {
        content
        createdAt
        id
        updatedAt
        user {
          id
          name
          picture
          avatarPosition
          avatarPositionX
          avatarScale
        }
      }
      totalCount
    }
  }
`);

export const userQuery = graphql(`
  query User($userId: String!) {
    user(id: $userId) {
      bio
      id
      name
      picture
      username
      banner
      bannerPosition
      bannerPositionX
      bannerScale
      avatarPosition
      avatarPositionX
      avatarScale
    }
  }
`);

export const postsByUserQuery = graphql(`
  query PostByUser($userId: String!) {
    postByUser(userId: $userId) {
      createdAt
      emoji
      id
      title
      updatedAt
      tags {
        id
        name
      }
      likeCount
      logAndCommentCount
    }
  }
`);

export const allPostsQuery = graphql(`
  query Posts {
    posts {
      createdAt
      emoji
      id
      likeCount
      logAndCommentCount
      title
      updatedAt
      tags {
        id
        name
      }
      user {
        id
        name
        picture
        avatarPosition
        avatarPositionX
        avatarScale
      }
    }
  }
`);

export const tagsQuery = graphql(`
  query Tags {
    tags {
      id
      name
      icon
    }
  }
`);

export const popularTagsQuery = graphql(`
  query PopularTags($limit: Int) {
    popularTags(limit: $limit) {
      id
      name
      icon
    }
  }
`);

export const searchPostsQuery = graphql(`
  query SearchPosts($searchPostsInput: SearchPostsInput!) {
    searchPosts(searchPostsInput: $searchPostsInput) {
      posts {
        createdAt
        emoji
        id
        likeCount
        logAndCommentCount
        title
        updatedAt
        viewCount
        tags {
          id
          name
          icon
        }
        user {
          id
          name
          picture
          avatarPosition
          avatarPositionX
          avatarScale
        }
      }
      totalCount
    }
  }
`);



