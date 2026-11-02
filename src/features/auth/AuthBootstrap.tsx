"use client";

import { useEffect } from "react";
import { restoreSession } from "./session";

export function AuthBootstrap() {
  useEffect(() => {
    void restoreSession();
  }, []);

  return null;
}