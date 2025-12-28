/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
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
  updatedAt: Scalars['DateTime']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createComment: Comment;
  createLog: Log;
  createPost: Post;
  deleteUser: User;
  removeComment: Comment;
  removeLog: Log;
  removePost: Post;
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


export type MutationRemoveCommentArgs = {
  id: Scalars['Int']['input'];
};


export type MutationRemoveLogArgs = {
  id: Scalars['Int']['input'];
};


export type MutationRemovePostArgs = {
  id: Scalars['Int']['input'];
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
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  picture: Scalars['String']['output'];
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

export type Post = {
  __typename?: 'Post';
  emoji: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  commentByLog: PaginatedComment;
  logByPost: PaginatedLog;
  me: User;
  myPosts: Array<Post>;
  post: Post;
  user?: Maybe<OtherUser>;
};


export type QueryCommentByLogArgs = {
  findCommentByLogInput: FindCommentByLogInput;
};


export type QueryLogByPostArgs = {
  findLogByPostInput: FindLogByPostInput;
};


export type QueryPostArgs = {
  id: Scalars['Int']['input'];
};


export type QueryUserArgs = {
  id: Scalars['String']['input'];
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
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserInput = {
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
  createdAt: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  picture: Scalars['String']['output'];
  updatedAt: Scalars['String']['output'];
  username?: Maybe<Scalars['String']['output']>;
};

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { __typename?: 'Query', me: { __typename?: 'User', createdAt: string, email: string, id: string, name: string, picture: string, updatedAt: string, username?: string | null } };


export const MeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"picture"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"username"}}]}}]}}]} as unknown as DocumentNode<MeQuery, MeQueryVariables>;