"use client";

import { useLenis } from "../utils/useLenis";

export default function LenisProvider({ children }) {
  useLenis();
  return <>{children}</>;
}
