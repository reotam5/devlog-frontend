import { useQuery } from "@apollo/client/react";
import { postsByUserQuery, userQuery } from "../../helpers/graphql/queries";
import { Route } from "../../routes/user.$user_id";

export const useProfilePage = () => {
  const { user_id } = Route.useParams();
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

  return {
    isErrorPage: !!error,
    name: userData?.user?.name,
    username: userData?.user?.username,
    bio: userData?.user?.bio,
    picture: userData?.user?.picture,

    posts: postsByUser?.postByUser ?? [],
    isLoadingPosts: loading,
  };
};
