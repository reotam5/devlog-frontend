import { graphql } from "./generated";

export const createPostMutation = graphql(`
  mutation CreatePost($createPostInput: CreatePostInput!) {
    createPost(createPostInput: $createPostInput) {
      id
    }
  }
`);

export const createLogMutation = graphql(`
  mutation CreateLog($createLogInput: CreateLogInput!) {
    createLog(createLogInput: $createLogInput) {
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
`);

export const createCommentMutation = graphql(`
  mutation CreateComment($createCommentInput: CreateCommentInput!) {
    createComment(createCommentInput: $createCommentInput) {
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
`);
