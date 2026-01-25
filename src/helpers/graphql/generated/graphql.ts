/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
};

export type Comment = {
  __typename?: 'Comment';
  content: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['Int']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<OtherUser>;
};

export type CreateCommentInput = {
  content: Scalars['String']['input'];
  logId: Scalars['Int']['input'];
};

export type CreateLogInput = {
  content: Scalars['String']['input'];
  postId: Scalars['Int']['input'];
};

export type CreatePostInput = {
  emoji: Scalars['String']['input'];
  tagIds?: InputMaybe<Array<Scalars['Int']['input']>>;
  title: Scalars['String']['input'];
};

export type FindCommentByLogInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  logId: Scalars['Int']['input'];
  offset?: InputMaybe<Scalars['Int']['input']>;
};

export type FindLogByPostInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  postId: Scalars['Int']['input'];
};

export type Log = {
  __typename?: 'Log';
  commentCount: Scalars['Int']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['Int']['output'];
  isLikedByCurrentUser: Scalars['Boolean']['output'];
  likeCount: Scalars['Int']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<OtherUser>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createComment: Comment;
  createLog: Log;
  createPost: Post;
  deleteUser: User;
  incrementPostViewCount: Post;
  removeComment: Comment;
  removeLog: Log;
  removePost: Post;
  toggleLikeLog: Log;
  updateComment: Comment;
  updateLog: Log;
  updatePost: Post;
  updateUser: User;
};


export type MutationCreateCommentArgs = {
  createCommentInput: CreateCommentInput;
};


export type MutationCreateLogArgs = {
  createLogInput: CreateLogInput;
};


export type MutationCreatePostArgs = {
  createPostInput: CreatePostInput;
};


export type MutationIncrementPostViewCountArgs = {
  id: Scalars['Int']['input'];
};


export type MutationRemoveCommentArgs = {
  id: Scalars['Int']['input'];
};


export type MutationRemoveLogArgs = {
  id: Scalars['Int']['input'];
};


export type MutationRemovePostArgs = {
  id: Scalars['Int']['input'];
};


export type MutationToggleLikeLogArgs = {
  logId: Scalars['Int']['input'];
};


export type MutationUpdateCommentArgs = {
  updateCommentInput: UpdateCommentInput;
};


export type MutationUpdateLogArgs = {
  updateLogInput: UpdateLogInput;
};


export type MutationUpdatePostArgs = {
  updatePostInput: UpdatePostInput;
};


export type MutationUpdateUserArgs = {
  request: UpdateUserInput;
};

export type OtherUser = {
  __typename?: 'OtherUser';
  avatarPosition?: Maybe<Scalars['Float']['output']>;
  avatarPositionX?: Maybe<Scalars['Float']['output']>;
  avatarScale?: Maybe<Scalars['Float']['output']>;
  banner?: Maybe<Scalars['String']['output']>;
  bannerPosition?: Maybe<Scalars['Float']['output']>;
  bannerPositionX?: Maybe<Scalars['Float']['output']>;
  bannerScale?: Maybe<Scalars['Float']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  picture?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type PaginatedComment = {
  __typename?: 'PaginatedComment';
  comments: Array<Comment>;
  totalCount: Scalars['Int']['output'];
};

export type PaginatedLog = {
  __typename?: 'PaginatedLog';
  logs: Array<Log>;
  totalCount: Scalars['Int']['output'];
};

export type PaginatedPosts = {
  __typename?: 'PaginatedPosts';
  posts: Array<Post>;
  totalCount: Scalars['Int']['output'];
};

export type Post = {
  __typename?: 'Post';
  createdAt: Scalars['DateTime']['output'];
  emoji: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  likeCount: Scalars['Int']['output'];
  logAndCommentCount: Scalars['Int']['output'];
  tags?: Maybe<Array<Tag>>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<OtherUser>;
  viewCount: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  commentByLog: PaginatedComment;
  logByPost: PaginatedLog;
  me: User;
  popularTags: Array<Tag>;
  post: Post;
  postByUser: Array<Post>;
  posts: Array<Post>;
  searchPosts: PaginatedPosts;
  tags: Array<Tag>;
  user?: Maybe<OtherUser>;
};


export type QueryCommentByLogArgs = {
  findCommentByLogInput: FindCommentByLogInput;
};


export type QueryLogByPostArgs = {
  findLogByPostInput: FindLogByPostInput;
};


export type QueryPopularTagsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPostArgs = {
  id: Scalars['Int']['input'];
};


export type QueryPostByUserArgs = {
  userId: Scalars['String']['input'];
};


export type QuerySearchPostsArgs = {
  searchPostsInput: SearchPostsInput;
};


export type QueryUserArgs = {
  id: Scalars['String']['input'];
};

export type SearchPostsInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  searchText?: InputMaybe<Scalars['String']['input']>;
  sortBy?: InputMaybe<SortBy>;
  tagIds?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export enum SortBy {
  Newest = 'NEWEST',
  Relevance = 'RELEVANCE',
  Trending = 'TRENDING'
}

export type Tag = {
  __typename?: 'Tag';
  icon?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
};

export type UpdateCommentInput = {
  commentId: Scalars['Int']['input'];
  content: Scalars['String']['input'];
};

export type UpdateLogInput = {
  content: Scalars['String']['input'];
  logId: Scalars['Int']['input'];
};

export type UpdatePostInput = {
  emoji?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
  tagIds?: InputMaybe<Array<Scalars['Int']['input']>>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
  /** Avatar Position Y (0-100) */
  avatarPosition?: InputMaybe<Scalars['Float']['input']>;
  /** Avatar Position X (0-100) */
  avatarPositionX?: InputMaybe<Scalars['Float']['input']>;
  /** Avatar Scale */
  avatarScale?: InputMaybe<Scalars['Float']['input']>;
  /** Banner Image (base64) */
  banner?: InputMaybe<Scalars['String']['input']>;
  /** Banner Position Y (0-100) */
  bannerPosition?: InputMaybe<Scalars['Float']['input']>;
  /** Banner Position X (0-100) */
  bannerPositionX?: InputMaybe<Scalars['Float']['input']>;
  /** Banner Scale */
  bannerScale?: InputMaybe<Scalars['Float']['input']>;
  /** Bio */
  bio?: InputMaybe<Scalars['String']['input']>;
  /** Email Address */
  email?: InputMaybe<Scalars['String']['input']>;
  /** User ID */
  id?: InputMaybe<Scalars['String']['input']>;
  /** User Name */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Profile Picture URL */
  picture?: InputMaybe<Scalars['String']['input']>;
  /** Username */
  username?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  avatarPosition?: Maybe<Scalars['Float']['output']>;
  /** Avatar Position X (0-100) */
  avatarPositionX?: Maybe<Scalars['Float']['output']>;
  /** Avatar Scale */
  avatarScale?: Maybe<Scalars['Float']['output']>;
  banner?: Maybe<Scalars['String']['output']>;
  bannerPosition?: Maybe<Scalars['Float']['output']>;
  /** Banner Position X (0-100) */
  bannerPositionX?: Maybe<Scalars['Float']['output']>;
  /** Banner Scale */
  bannerScale?: Maybe<Scalars['Float']['output']>;
  /** Bio */
  bio?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  picture?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['String']['output'];
  username?: Maybe<Scalars['String']['output']>;
};

export type CreatePostMutationVariables = Exact<{
  createPostInput: CreatePostInput;
}>;


export type CreatePostMutation = { __typename?: 'Mutation', createPost: { __typename?: 'Post', id: number } };

export type CreateLogMutationVariables = Exact<{
  createLogInput: CreateLogInput;
}>;


export type CreateLogMutation = { __typename?: 'Mutation', createLog: { __typename?: 'Log', commentCount: number, isLikedByCurrentUser: boolean, likeCount: number, content: string, createdAt: any, id: number, updatedAt: any, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null } };

export type CreateCommentMutationVariables = Exact<{
  createCommentInput: CreateCommentInput;
}>;


export type CreateCommentMutation = { __typename?: 'Mutation', createComment: { __typename?: 'Comment', content: string, createdAt: any, id: number, updatedAt: any, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null } };

export type ToggleLikeLogMutationVariables = Exact<{
  logId: Scalars['Int']['input'];
}>;


export type ToggleLikeLogMutation = { __typename?: 'Mutation', toggleLikeLog: { __typename?: 'Log', id: number } };

export type UpdateUserMutationVariables = Exact<{
  request: UpdateUserInput;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser: { __typename?: 'User', id: string, name: string, username?: string | null, email: string, picture?: string | null, bio?: string | null, banner?: string | null, bannerPosition?: number | null, bannerPositionX?: number | null, bannerScale?: number | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null, createdAt: string, updatedAt: string } };

export type UpdatePostMutationVariables = Exact<{
  updatePostInput: UpdatePostInput;
}>;


export type UpdatePostMutation = { __typename?: 'Mutation', updatePost: { __typename?: 'Post', id: number, title: string, emoji: string, tags?: Array<{ __typename?: 'Tag', id: number, name: string }> | null } };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { __typename?: 'Query', me: { __typename?: 'User', createdAt: string, email: string, id: string, name: string, picture?: string | null, updatedAt: string, username?: string | null, bio?: string | null, banner?: string | null, bannerPosition?: number | null, bannerPositionX?: number | null, bannerScale?: number | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } };

export type PostQueryVariables = Exact<{
  postId: Scalars['Int']['input'];
  findLogByPostInput: FindLogByPostInput;
}>;


export type PostQuery = { __typename?: 'Query', post: { __typename?: 'Post', emoji: string, id: number, title: string, updatedAt: any, tags?: Array<{ __typename?: 'Tag', id: number, name: string }> | null, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, bio?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null }, logByPost: { __typename?: 'PaginatedLog', totalCount: number, logs: Array<{ __typename?: 'Log', commentCount: number, isLikedByCurrentUser: boolean, likeCount: number, content: string, createdAt: any, id: number, updatedAt: any, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null }> } };

export type CommentByLogQueryVariables = Exact<{
  findCommentByLogInput: FindCommentByLogInput;
}>;


export type CommentByLogQuery = { __typename?: 'Query', commentByLog: { __typename?: 'PaginatedComment', totalCount: number, comments: Array<{ __typename?: 'Comment', content: string, createdAt: any, id: number, updatedAt: any, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null }> } };

export type UserQueryVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type UserQuery = { __typename?: 'Query', user?: { __typename?: 'OtherUser', bio?: string | null, id: string, name: string, picture?: string | null, username?: string | null, banner?: string | null, bannerPosition?: number | null, bannerPositionX?: number | null, bannerScale?: number | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null };

export type PostByUserQueryVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type PostByUserQuery = { __typename?: 'Query', postByUser: Array<{ __typename?: 'Post', createdAt: any, emoji: string, id: number, title: string, updatedAt: any, likeCount: number, logAndCommentCount: number, tags?: Array<{ __typename?: 'Tag', id: number, name: string }> | null }> };

export type PostsQueryVariables = Exact<{ [key: string]: never; }>;


export type PostsQuery = { __typename?: 'Query', posts: Array<{ __typename?: 'Post', createdAt: any, emoji: string, id: number, likeCount: number, logAndCommentCount: number, title: string, updatedAt: any, tags?: Array<{ __typename?: 'Tag', id: number, name: string }> | null, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null }> };

export type TagsQueryVariables = Exact<{ [key: string]: never; }>;


export type TagsQuery = { __typename?: 'Query', tags: Array<{ __typename?: 'Tag', id: number, name: string, icon?: string | null }> };

export type PopularTagsQueryVariables = Exact<{
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type PopularTagsQuery = { __typename?: 'Query', popularTags: Array<{ __typename?: 'Tag', id: number, name: string, icon?: string | null }> };

export type SearchPostsQueryVariables = Exact<{
  searchPostsInput: SearchPostsInput;
}>;


export type SearchPostsQuery = { __typename?: 'Query', searchPosts: { __typename?: 'PaginatedPosts', totalCount: number, posts: Array<{ __typename?: 'Post', createdAt: any, emoji: string, id: number, likeCount: number, logAndCommentCount: number, title: string, updatedAt: any, viewCount: number, tags?: Array<{ __typename?: 'Tag', id: number, name: string, icon?: string | null }> | null, user?: { __typename?: 'OtherUser', id: string, name: string, picture?: string | null, avatarPosition?: number | null, avatarPositionX?: number | null, avatarScale?: number | null } | null }> } };


export const CreatePostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createPostInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreatePostInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createPostInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createPostInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreatePostMutation, CreatePostMutationVariables>;
export const CreateLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createLogInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateLogInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createLog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createLogInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createLogInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"isLikedByCurrentUser"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}}]}}]} as unknown as DocumentNode<CreateLogMutation, CreateLogMutationVariables>;
export const CreateCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"createCommentInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCommentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"createCommentInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"createCommentInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}}]}}]} as unknown as DocumentNode<CreateCommentMutation, CreateCommentMutationVariables>;
export const ToggleLikeLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ToggleLikeLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"logId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"toggleLikeLog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"logId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"logId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<ToggleLikeLogMutation, ToggleLikeLogMutationVariables>;
export const UpdateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"request"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateUserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"request"},"value":{"kind":"Variable","name":{"kind":"Name","value":"request"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"bio"}},{"kind":"Field","name":{"kind":"Name","value":"banner"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPosition"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"bannerScale"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateUserMutation, UpdateUserMutationVariables>;
export const UpdatePostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updatePostInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdatePostInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"updatePostInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updatePostInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<UpdatePostMutation, UpdatePostMutationVariables>;
export const MeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"bio"}},{"kind":"Field","name":{"kind":"Name","value":"banner"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPosition"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"bannerScale"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}}]} as unknown as DocumentNode<MeQuery, MeQueryVariables>;
export const PostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Post"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"findLogByPostInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FindLogByPostInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"post"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"bio"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"logByPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"findLogByPostInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"findLogByPostInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"logs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"isLikedByCurrentUser"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}}]}}]}}]} as unknown as DocumentNode<PostQuery, PostQueryVariables>;
export const CommentByLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CommentByLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"findCommentByLogInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FindCommentByLogInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"commentByLog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"findCommentByLogInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"findCommentByLogInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]} as unknown as DocumentNode<CommentByLogQuery, CommentByLogQueryVariables>;
export const UserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"User"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bio"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"banner"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPosition"}},{"kind":"Field","name":{"kind":"Name","value":"bannerPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"bannerScale"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}}]} as unknown as DocumentNode<UserQuery, UserQueryVariables>;
export const PostByUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PostByUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"postByUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"logAndCommentCount"}}]}}]}}]} as unknown as DocumentNode<PostByUserQuery, PostByUserQueryVariables>;
export const PostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Posts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"posts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"logAndCommentCount"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}}]}}]} as unknown as DocumentNode<PostsQuery, PostsQueryVariables>;
export const TagsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"icon"}}]}}]}}]} as unknown as DocumentNode<TagsQuery, TagsQueryVariables>;
export const PopularTagsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PopularTags"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"popularTags"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"icon"}}]}}]}}]} as unknown as DocumentNode<PopularTagsQuery, PopularTagsQueryVariables>;
export const SearchPostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SearchPosts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"searchPostsInput"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchPostsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"searchPosts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"searchPostsInput"},"value":{"kind":"Variable","name":{"kind":"Name","value":"searchPostsInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"posts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"emoji"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"logAndCommentCount"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"viewCount"}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"icon"}}]}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPosition"}},{"kind":"Field","name":{"kind":"Name","value":"avatarPositionX"}},{"kind":"Field","name":{"kind":"Name","value":"avatarScale"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]} as unknown as DocumentNode<SearchPostsQuery, SearchPostsQueryVariables>;