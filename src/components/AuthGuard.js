"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthGuard({ children, allowedAccess }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const access = localStorage.getItem("acesso");
    const token = localStorage.getItem("token");

    if (!access || !token) {
      router.replace("/");
      return;
    }

    if (allowedAccess && !allowedAccess.includes(access)) {
      router.replace("/menu");
      return;
    }

    setAuthorized(true);
  }, [allowedAccess, router]);

  if (!authorized) {
    return null;
  }

  return children;
}
