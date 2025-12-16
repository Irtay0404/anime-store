import { gql } from "graphql-tag";

export const typeDefs = gql`
  # ===========================
  # User
  # ===========================
  type User {
    id: ID!
    email: String!
    name: String!
    role: String!
    isDeleted: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  input CreateUserInput {
    email: String!
    password: String!
    name: String!
  }

  # ===========================
  # Category
  # ===========================
  type Category {
    id: ID!
    name: String!
    slug: String!
    description: String
    sortOrder: Int!
    isDeleted: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  input CreateCategoryInput {
    name: String!
    slug: String!
    description: String
    sortOrder: Int
  }

  # ===========================
  # Manga
  # ===========================
  type Manga {
    id: ID!
    title: String!
    author: String!
    price: Float!
    stock: Int!
    category: Category!
    description: String!
    coverImageUrl: String!
    isDeleted: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  input CreateMangaInput {
    title: String!
    author: String!
    price: Float!
    stock: Int!
    categoryId: ID!
    description: String!
    coverImageUrl: String!
  }

  # ===========================
  # OrderItem
  # ===========================
  type OrderItem {
    manga: Manga!
    quantity: Int!
    price: Float!
    titleSnapshot: String!
    coverSnapshot: String!
  }

  # ===========================
  # Order
  # ===========================
  type Order {
    id: ID!
    user: User!
    items: [OrderItem!]!
    totalPrice: Float!
    status: String!
    paymentStatus: String!
    isDeleted: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  input CreateOrderItemInput {
    mangaId: ID!
    quantity: Int!
  }

  input CreateOrderInput {
    items: [CreateOrderItemInput!]!
  }

  # ===========================
  # Queries
  # ===========================
  type Query {
    users: [User!]!
    categories: [Category!]!
    mangas: [Manga!]!
    orders: [Order!]!
  }

  type AuthPayload { 
  token: String! user: User!
   }

  # ===========================
  # Mutations
  # ===========================
  type Mutation {
    createUser(input: CreateUserInput!): User!
    createCategory(input: CreateCategoryInput!): Category!
    createManga(input: CreateMangaInput!): Manga!
    createOrder(input: CreateOrderInput!): Order!
    register(input: CreateUserInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    updateCategory(id: ID!, input: CreateCategoryInput!): Category!
    deleteCategory(id: ID!): Boolean!
    updateManga(id: ID!, input: CreateMangaInput!): Manga!
    deleteManga(id: ID!): Boolean!
    updateUser(id: ID!, name: String, role: String): User!
    deleteUser(id: ID!): Boolean!
  }
`;
