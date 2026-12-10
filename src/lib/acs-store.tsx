"use client";

import type { SiteRecord } from "./acs-types";

export function useAcsStore(): { data: { sites: SiteRecord[] } } {
  return { data: { sites: [] } };
}
