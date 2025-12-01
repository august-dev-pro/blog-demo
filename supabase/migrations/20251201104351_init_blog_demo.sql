/*
  # Initial Blog Demo Schema
  
  1. New Tables
    - `user`
      - `id` (text, primary key)
      - `createdAt` (timestamp)
      - `updatedAt` (timestamp)
      - `email` (text)
      - `password` (text)
      - `username` (text)
      - `isActive` (boolean)
      - `role` (Role enum, default: USER)
    - `post`
      - `id` (text, primary key)
      - `createdAt` (timestamp)
      - `updatedAt` (timestamp)
      - `title` (text)
      - `content` (text)
      - `published` (boolean)
      - `authorId` (text)
    - `comment`
      - `id` (text, primary key)
      - `createdAt` (timestamp)
      - `updatedAt` (timestamp)
      - `content` (text)
      - `postId` (text)
      - `authorId` (text)
  
  2. Enums
    - `Role`: USER, ADMIN, SUPER_ADMIN
*/

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN', 'SUPER_ADMIN');

-- CreateTable
CREATE TABLE IF NOT EXISTS "user" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "post" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL,
    "authorId" TEXT NOT NULL,

    CONSTRAINT "post_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE IF NOT EXISTS "comment" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "content" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,

    CONSTRAINT "comment_pkey" PRIMARY KEY ("id")
);
