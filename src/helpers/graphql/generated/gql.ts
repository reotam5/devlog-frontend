/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n": typeof types.CreatePostDocument,
    "\n  mutation CreateLog($createLogInput: CreateLogInput!) {\n    createLog(createLogInput: $createLogInput) {\n      commentCount\n      isLikedByCurrentUser\n      likeCount\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n": typeof types.CreateLogDocument,
    "\n  mutation CreateComment($createCommentInput: CreateCommentInput!) {\n    createComment(createCommentInput: $createCommentInput) {\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n": typeof types.CreateCommentDocument,
    "\n  mutation ToggleLikeLog($logId: Int!) {\n    toggleLikeLog(logId: $logId) {\n      id\n    }\n  }\n": typeof types.ToggleLikeLogDocument,
    "\n  mutation UpdateUser($request: UpdateUserInput!) {\n    updateUser(request: $request) {\n      id\n      name\n      username\n      email\n      picture\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.UpdateUserDocument,
    "\n  mutation UpdatePost($updatePostInput: UpdatePostInput!) {\n    updatePost(updatePostInput: $updatePostInput) {\n      id\n      title\n      emoji\n      tags {\n        id\n        name\n      }\n    }\n  }\n": typeof types.UpdatePostDocument,
    "\n  query Me {\n    me {\n      createdAt\n      email\n      id\n      name\n      picture\n      updatedAt\n      username\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n": typeof types.MeDocument,
    "\n  query Post($postId: Int!, $findLogByPostInput: FindLogByPostInput!) {\n    post(id: $postId) {\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        bio\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n    logByPost(findLogByPostInput: $findLogByPostInput) {\n      totalCount\n      logs {\n        commentCount\n        isLikedByCurrentUser\n        likeCount\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n    }\n  }\n": typeof types.PostDocument,
    "\n  query CommentByLog($findCommentByLogInput: FindCommentByLogInput!) {\n    commentByLog(findCommentByLogInput: $findCommentByLogInput) {\n      comments {\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n": typeof types.CommentByLogDocument,
    "\n  query User($userId: String!) {\n    user(id: $userId) {\n      bio\n      id\n      name\n      picture\n      username\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n": typeof types.UserDocument,
    "\n  query PostByUser($userId: String!) {\n    postByUser(userId: $userId) {\n      createdAt\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      likeCount\n      logAndCommentCount\n    }\n  }\n": typeof types.PostByUserDocument,
    "\n  query Posts {\n    posts {\n      createdAt\n      emoji\n      id\n      likeCount\n      logAndCommentCount\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n": typeof types.PostsDocument,
    "\n  query Tags {\n    tags {\n      id\n      name\n      icon\n    }\n  }\n": typeof types.TagsDocument,
    "\n  query PopularTags($limit: Int) {\n    popularTags(limit: $limit) {\n      id\n      name\n      icon\n    }\n  }\n": typeof types.PopularTagsDocument,
    "\n  query SearchPosts($searchPostsInput: SearchPostsInput!) {\n    searchPosts(searchPostsInput: $searchPostsInput) {\n      posts {\n        createdAt\n        emoji\n        id\n        likeCount\n        logAndCommentCount\n        title\n        updatedAt\n        viewCount\n        tags {\n          id\n          name\n          icon\n        }\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n": typeof types.SearchPostsDocument,
};
const documents: Documents = {
    "\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n": types.CreatePostDocument,
    "\n  mutation CreateLog($createLogInput: CreateLogInput!) {\n    createLog(createLogInput: $createLogInput) {\n      commentCount\n      isLikedByCurrentUser\n      likeCount\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n": types.CreateLogDocument,
    "\n  mutation CreateComment($createCommentInput: CreateCommentInput!) {\n    createComment(createCommentInput: $createCommentInput) {\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n": types.CreateCommentDocument,
    "\n  mutation ToggleLikeLog($logId: Int!) {\n    toggleLikeLog(logId: $logId) {\n      id\n    }\n  }\n": types.ToggleLikeLogDocument,
    "\n  mutation UpdateUser($request: UpdateUserInput!) {\n    updateUser(request: $request) {\n      id\n      name\n      username\n      email\n      picture\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n      createdAt\n      updatedAt\n    }\n  }\n": types.UpdateUserDocument,
    "\n  mutation UpdatePost($updatePostInput: UpdatePostInput!) {\n    updatePost(updatePostInput: $updatePostInput) {\n      id\n      title\n      emoji\n      tags {\n        id\n        name\n      }\n    }\n  }\n": types.UpdatePostDocument,
    "\n  query Me {\n    me {\n      createdAt\n      email\n      id\n      name\n      picture\n      updatedAt\n      username\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n": types.MeDocument,
    "\n  query Post($postId: Int!, $findLogByPostInput: FindLogByPostInput!) {\n    post(id: $postId) {\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        bio\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n    logByPost(findLogByPostInput: $findLogByPostInput) {\n      totalCount\n      logs {\n        commentCount\n        isLikedByCurrentUser\n        likeCount\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n    }\n  }\n": types.PostDocument,
    "\n  query CommentByLog($findCommentByLogInput: FindCommentByLogInput!) {\n    commentByLog(findCommentByLogInput: $findCommentByLogInput) {\n      comments {\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n": types.CommentByLogDocument,
    "\n  query User($userId: String!) {\n    user(id: $userId) {\n      bio\n      id\n      name\n      picture\n      username\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n": types.UserDocument,
    "\n  query PostByUser($userId: String!) {\n    postByUser(userId: $userId) {\n      createdAt\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      likeCount\n      logAndCommentCount\n    }\n  }\n": types.PostByUserDocument,
    "\n  query Posts {\n    posts {\n      createdAt\n      emoji\n      id\n      likeCount\n      logAndCommentCount\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n": types.PostsDocument,
    "\n  query Tags {\n    tags {\n      id\n      name\n      icon\n    }\n  }\n": types.TagsDocument,
    "\n  query PopularTags($limit: Int) {\n    popularTags(limit: $limit) {\n      id\n      name\n      icon\n    }\n  }\n": types.PopularTagsDocument,
    "\n  query SearchPosts($searchPostsInput: SearchPostsInput!) {\n    searchPosts(searchPostsInput: $searchPostsInput) {\n      posts {\n        createdAt\n        emoji\n        id\n        likeCount\n        logAndCommentCount\n        title\n        updatedAt\n        viewCount\n        tags {\n          id\n          name\n          icon\n        }\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n": types.SearchPostsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreatePost($createPostInput: CreatePostInput!) {\n    createPost(createPostInput: $createPostInput) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateLog($createLogInput: CreateLogInput!) {\n    createLog(createLogInput: $createLogInput) {\n      commentCount\n      isLikedByCurrentUser\n      likeCount\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateLog($createLogInput: CreateLogInput!) {\n    createLog(createLogInput: $createLogInput) {\n      commentCount\n      isLikedByCurrentUser\n      likeCount\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateComment($createCommentInput: CreateCommentInput!) {\n    createComment(createCommentInput: $createCommentInput) {\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateComment($createCommentInput: CreateCommentInput!) {\n    createComment(createCommentInput: $createCommentInput) {\n      content\n      createdAt\n      id\n      updatedAt\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ToggleLikeLog($logId: Int!) {\n    toggleLikeLog(logId: $logId) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation ToggleLikeLog($logId: Int!) {\n    toggleLikeLog(logId: $logId) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateUser($request: UpdateUserInput!) {\n    updateUser(request: $request) {\n      id\n      name\n      username\n      email\n      picture\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateUser($request: UpdateUserInput!) {\n    updateUser(request: $request) {\n      id\n      name\n      username\n      email\n      picture\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdatePost($updatePostInput: UpdatePostInput!) {\n    updatePost(updatePostInput: $updatePostInput) {\n      id\n      title\n      emoji\n      tags {\n        id\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation UpdatePost($updatePostInput: UpdatePostInput!) {\n    updatePost(updatePostInput: $updatePostInput) {\n      id\n      title\n      emoji\n      tags {\n        id\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Me {\n    me {\n      createdAt\n      email\n      id\n      name\n      picture\n      updatedAt\n      username\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n"): (typeof documents)["\n  query Me {\n    me {\n      createdAt\n      email\n      id\n      name\n      picture\n      updatedAt\n      username\n      bio\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Post($postId: Int!, $findLogByPostInput: FindLogByPostInput!) {\n    post(id: $postId) {\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        bio\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n    logByPost(findLogByPostInput: $findLogByPostInput) {\n      totalCount\n      logs {\n        commentCount\n        isLikedByCurrentUser\n        likeCount\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query Post($postId: Int!, $findLogByPostInput: FindLogByPostInput!) {\n    post(id: $postId) {\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        bio\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n    logByPost(findLogByPostInput: $findLogByPostInput) {\n      totalCount\n      logs {\n        commentCount\n        isLikedByCurrentUser\n        likeCount\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CommentByLog($findCommentByLogInput: FindCommentByLogInput!) {\n    commentByLog(findCommentByLogInput: $findCommentByLogInput) {\n      comments {\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n"): (typeof documents)["\n  query CommentByLog($findCommentByLogInput: FindCommentByLogInput!) {\n    commentByLog(findCommentByLogInput: $findCommentByLogInput) {\n      comments {\n        content\n        createdAt\n        id\n        updatedAt\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query User($userId: String!) {\n    user(id: $userId) {\n      bio\n      id\n      name\n      picture\n      username\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n"): (typeof documents)["\n  query User($userId: String!) {\n    user(id: $userId) {\n      bio\n      id\n      name\n      picture\n      username\n      banner\n      bannerPosition\n      bannerPositionX\n      bannerScale\n      avatarPosition\n      avatarPositionX\n      avatarScale\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query PostByUser($userId: String!) {\n    postByUser(userId: $userId) {\n      createdAt\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      likeCount\n      logAndCommentCount\n    }\n  }\n"): (typeof documents)["\n  query PostByUser($userId: String!) {\n    postByUser(userId: $userId) {\n      createdAt\n      emoji\n      id\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      likeCount\n      logAndCommentCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Posts {\n    posts {\n      createdAt\n      emoji\n      id\n      likeCount\n      logAndCommentCount\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n"): (typeof documents)["\n  query Posts {\n    posts {\n      createdAt\n      emoji\n      id\n      likeCount\n      logAndCommentCount\n      title\n      updatedAt\n      tags {\n        id\n        name\n      }\n      user {\n        id\n        name\n        picture\n        avatarPosition\n        avatarPositionX\n        avatarScale\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Tags {\n    tags {\n      id\n      name\n      icon\n    }\n  }\n"): (typeof documents)["\n  query Tags {\n    tags {\n      id\n      name\n      icon\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query PopularTags($limit: Int) {\n    popularTags(limit: $limit) {\n      id\n      name\n      icon\n    }\n  }\n"): (typeof documents)["\n  query PopularTags($limit: Int) {\n    popularTags(limit: $limit) {\n      id\n      name\n      icon\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchPosts($searchPostsInput: SearchPostsInput!) {\n    searchPosts(searchPostsInput: $searchPostsInput) {\n      posts {\n        createdAt\n        emoji\n        id\n        likeCount\n        logAndCommentCount\n        title\n        updatedAt\n        viewCount\n        tags {\n          id\n          name\n          icon\n        }\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n"): (typeof documents)["\n  query SearchPosts($searchPostsInput: SearchPostsInput!) {\n    searchPosts(searchPostsInput: $searchPostsInput) {\n      posts {\n        createdAt\n        emoji\n        id\n        likeCount\n        logAndCommentCount\n        title\n        updatedAt\n        viewCount\n        tags {\n          id\n          name\n          icon\n        }\n        user {\n          id\n          name\n          picture\n          avatarPosition\n          avatarPositionX\n          avatarScale\n        }\n      }\n      totalCount\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;