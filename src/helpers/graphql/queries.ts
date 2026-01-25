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
      bannerScale
      avatarPosition
      avatarPositionX
      avatarScale
      followerCount
      followingCount
      settings {
        theme
        language
      }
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
        icon
      }
      user {
        id
        name
        username
        picture
        bio
        avatarPosition
        avatarPositionX
        avatarScale
        isFollowing
        followerCount
        followingCount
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
          username
          picture
          avatarPosition
          avatarPositionX
          avatarScale
          isFollowing
          followerCount
          followingCount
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
          username
          picture
          avatarPosition
          avatarPositionX
          avatarScale
          isFollowing
          followerCount
          followingCount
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
      isFollowing
      followerCount
      followingCount
    }
  }
`);

export const postsByUserQuery = graphql(`
  query PostByUser($userId: String!, $limit: Int, $offset: Int) {
    postByUser(userId: $userId, limit: $limit, offset: $offset) {
      posts {
        createdAt
        emoji
        id
        title
        updatedAt
        tags {
          id
          name
          icon
        }
        likeCount
        logAndCommentCount
      }
      totalCount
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
        icon
      }
      user {
        id
        name
        username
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
          username
          picture
          avatarPosition
          avatarPositionX
          avatarScale
          isFollowing
          followerCount
          followingCount
        }
      }
      totalCount
    }
  }
`);

export const followingPostsQuery = graphql(`
  query FollowingPosts($limit: Int, $offset: Int) {
    followingPosts(limit: $limit, offset: $offset) {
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
          username
          picture
          avatarPosition
          avatarPositionX
          avatarScale
          isFollowing
          followerCount
          followingCount
        }
      }
      totalCount
    }
  }
`);




export const userByUsernameQuery = graphql(`
  query UserByUsername($username: String!) {
    userByUsername(username: $username) {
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
      isFollowing
      followerCount
      followingCount
    }
  }
`);

export const linkPreviewQuery = graphql(`
  query LinkPreview($url: String!) {
    linkPreview(url: $url) {
      url
      title
      description
      image
      siteName
    }
  }
`);
