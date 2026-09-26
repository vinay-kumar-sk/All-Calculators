import { useCallback, useEffect, useState } from "react";
import { getFavorites, toggleFavorite as toggleStored } from "@/lib/storage";

export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(getFavorites());
  }, []);

  const toggle = useCallback((id: string) => {
    setIds(toggleStored(id));
  }, []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  return { ids, toggle, has };
}
