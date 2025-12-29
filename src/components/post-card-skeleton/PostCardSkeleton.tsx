import { Skeleton, SkeletonItem } from "@fluentui/react-components";

const PostCardSkeleton = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "92px 1fr",
        gap: 16,
      }}
    >
      <SkeletonItem shape="square" style={{ width: "100%", height: "92px" }} />
      <Skeleton
        style={{
          gap: "10px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-around",
        }}
      >
        <SkeletonItem shape="rectangle" />
        <SkeletonItem shape="rectangle" />
        <SkeletonItem shape="rectangle" />
      </Skeleton>
    </div>
  );
};

export default PostCardSkeleton;
