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
    }
  }
`);
