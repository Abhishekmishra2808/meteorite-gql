import { gql } from "@apollo/client";

/* CREATE USER */
export const CREATE_USER_DB = gql`
  mutation CreateUserDb(
    $Name: String!
    $email: String!
    $phone: Int
    $is_active: Boolean
  ) {
    createUserDb(
      data: {
        Name: $Name
        email: $email
        phone: $phone
        is_active: $is_active
      }
    ) {
      documentId
      Name
      email
      phone
      is_active
    }
  }
`;

/* UPDATE USER */
export const UPDATE_USER_DB = gql`
  mutation UpdateUserDb(
    $documentId: ID!
    $Name: String
    $email: String
    $phone: Int
    $is_active: Boolean
  ) {
    updateUserDb(
      documentId: $documentId
      data: {
        Name: $Name
        email: $email
        phone: $phone
        is_active: $is_active
      }
    ) {
      documentId
      Name
      email
      phone
      is_active
    }
  }
`;

/* DELETE USER */
export const DELETE_USER_DB = gql`
  mutation DeleteUserDb($documentId: ID!) {
    deleteUserDb(documentId: $documentId) {
      documentId
    }
  }
`;

