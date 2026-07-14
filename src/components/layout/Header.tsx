"use client";

import SearchBar from "./SearchBar";
import NotificationMenu from "./NotificationMenu";
import UserMenu from "./UserMenu";
import QuickCreate from "./QuickCreate";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b bg-background/80 px-8 backdrop-blur-xl">

      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Welcome back 👋
        </p>
      </div>

      <div className="flex items-center gap-4">

        <SearchBar />

        <QuickCreate />

        <NotificationMenu />

        <UserMenu />

      </div>

    </header>
  );
}