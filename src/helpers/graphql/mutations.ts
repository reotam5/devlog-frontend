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
        avatarPosition
        avatarPositionX
        avatarScale
      }
    }
  }
`);

export const likeLogMutation = graphql(`
  mutation ToggleLikeLog($logId: Int!) {
    toggleLikeLog(logId: $logId) {
      id
    }
  }
`);

export const updateUserMutation = graphql(`
  mutation UpdateUser($request: UpdateUserInput!) {
    updateUser(request: $request) {
      id
      name
      username
      email
      picture
      bio
      banner
      bannerPosition
      bannerPositionX
      bannerScale
      avatarPosition
      avatarPositionX
      avatarScale
      createdAt
      updatedAt
    }
  }
`);

export const updatePostMutation = graphql(`
  mutation UpdatePost($updatePostInput: UpdatePostInput!) {
    updatePost(updatePostInput: $updatePostInput) {
      id
      title
      emoji
      tags {
        id
        name
      }
    }
  }
`);
