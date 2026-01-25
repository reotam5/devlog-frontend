import { Avatar, Button, Dialog, DialogBody, DialogContent, DialogSurface, DialogTitle, Spinner, Tab, TabList } from "@fluentui/react-components";
import { useMutation, useQuery } from "@apollo/client/react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { graphql } from "../../helpers/graphql/generated";
import { useNavigate } from "@tanstack/react-router";
import { followUserMutation, unfollowUserMutation } from "../../helpers/graphql/mutations";

import { useAuth } from "../../hooks/useAuth";

const followersQuery = graphql(`
  query Followers($userId: String!, $limit: Int, $offset: Int) {
    followers(userId: $userId, limit: $limit, offset: $offset) {
      id
      name
      username
      picture
      isFollowing
    }
  }
`);

const followingQuery = graphql(`
  query Following($userId: String!, $limit: Int, $offset: Int) {
    following(userId: $userId, limit: $limit, offset: $offset) {
      id
      name
      username
      picture
      isFollowing
    }
  }
`);

interface FollowListDialogProps {
    userId: string;
    initialTab?: "followers" | "following";
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const FollowListDialog = ({ userId, initialTab = "followers", open, onOpenChange }: FollowListDialogProps) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [selectedTab, setSelectedTab] = useState<"followers" | "following">(initialTab);
    const { user: me } = useAuth();

    const [followUser] = useMutation(followUserMutation);
    const [unfollowUser] = useMutation(unfollowUserMutation);

    useEffect(() => {
        if (open) {
            setSelectedTab(initialTab);
        }
    }, [open, initialTab]);

    const query = selectedTab === "followers" ? followersQuery : followingQuery;

    const { data, loading, fetchMore } = useQuery(query, {
        variables: { userId, limit: 20, offset: 0 },
        skip: !open,
        notifyOnNetworkStatusChange: true,
    });

    const users = selectedTab === "followers"
        ? (data as any)?.followers
        : (data as any)?.following;

    const handleFollow = async (e: React.MouseEvent, user: any) => {
        e.stopPropagation();
        if (user.isFollowing) {
            await unfollowUser({
                variables: { userId: user.id },
                update: (cache) => {
                    cache.modify({
                        id: cache.identify({ __typename: 'OtherUser', id: user.id }),
                        fields: { isFollowing: () => false },
                    });
                }
            });
        } else {
            await followUser({
                variables: { userId: user.id },
                update: (cache) => {
                    cache.modify({
                        id: cache.identify({ __typename: 'OtherUser', id: user.id }),
                        fields: { isFollowing: () => true },
                    });
                }
            });
        }
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const bottom = e.currentTarget.scrollHeight - e.currentTarget.scrollTop === e.currentTarget.clientHeight;
        if (bottom && !loading && users && users.length % 20 === 0) {
            fetchMore({
                variables: { offset: users.length },
                updateQuery: (prev: any, { fetchMoreResult }: any) => {
                    if (!fetchMoreResult) return prev;
                    if (selectedTab === "followers") {
                        return {
                            ...prev,
                            followers: [...prev.followers, ...fetchMoreResult.followers]
                        };
                    } else {
                        return {
                            ...prev,
                            following: [...prev.following, ...fetchMoreResult.following]
                        };
                    }
                },
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={(_, { open }) => onOpenChange(open)}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>
                        <TabList
                            selectedValue={selectedTab}
                            onTabSelect={(_, data) => setSelectedTab(data.value as "followers" | "following")}
                        >
                            <Tab value="followers">{t("auth.followers")}</Tab>
                            <Tab value="following">{t("auth.following")}</Tab>
                        </TabList>
                    </DialogTitle>
                    <DialogContent style={{ height: 400, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }} onScroll={handleScroll}>
                        {loading && !users && <Spinner />}
                        {users?.map((user: any) => (
                            <div key={user.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 5, cursor: "pointer" }} onClick={() => {
                                onOpenChange(false);
                                navigate({ to: `/users/${user.username}/posts` });
                            }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <Avatar name={user.name} image={{ src: user.picture || undefined }} />
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        <span style={{ fontWeight: 600 }}>{user.name}</span>
                                        <span style={{ fontSize: 12, color: "#666" }}>@{user.username}</span>
                                    </div>
                                </div>
                                {me?.id !== user.id && (
                                    <Button
                                        size="small"
                                        appearance={user.isFollowing ? "outline" : "secondary"}
                                        onClick={(e) => handleFollow(e, user)}
                                    >
                                        {user.isFollowing ? t("auth.following") : t("auth.follow")}
                                    </Button>
                                )}
                            </div>
                        ))}
                        {loading && users && <Spinner size="tiny" />}
                    </DialogContent>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};
