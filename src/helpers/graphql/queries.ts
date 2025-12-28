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
      user {
        id
        name
        picture
        bio
      }
    }
    logByPost(findLogByPostInput: $findLogByPostInput) {
      totalCount
      logs {
        commentCount
        content
        createdAt
        id
        updatedAt
        user {
          id
          name
          picture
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
        }
      }
      totalCount
    }
  }
`);
