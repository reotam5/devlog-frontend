import { useQuery } from "@apollo/client/react";
import { postsByUserQuery, userQuery } from "../../helpers/graphql/queries";
import { useAuth } from "../../hooks/useAuth";
import { Route } from "../../routes/user.$user_id";

export const useProfilePage = () => {
  const { user_id } = Route.useParams();
  const { user: loggedInUser } = useAuth();

  const { data: userData, error } = useQuery(userQuery, {
    skip: !user_id,
    variables: {
      userId: user_id,
    },
  });

  const { data: postsByUser, loading } = useQuery(postsByUserQuery, {
    skip: !user_id,
    variables: {
      userId: user_id,
    },
  });

  const onClickFollow = () => {
    // Follow user logic here
  };

  return {
    isErrorPage: !!error,
    userId: user_id,
    name: userData?.user?.name,
    username: userData?.user?.username,
    bio: userData?.user?.bio,
    picture: userData?.user?.picture,
    banner: userData?.user?.banner,
    bannerPosition: userData?.user?.bannerPosition,
    bannerPositionX: userData?.user?.bannerPositionX,
    bannerScale: userData?.user?.bannerScale,
    avatarPosition: userData?.user?.avatarPosition,
    avatarPositionX: userData?.user?.avatarPositionX,
    avatarScale: userData?.user?.avatarScale,

    posts: postsByUser?.postByUser ?? [],
    isLoadingPosts: loading,
    isMe: loggedInUser?.id === user_id,
    onClickFollow,
  };
};
