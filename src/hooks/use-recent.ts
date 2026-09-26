import { useCallback, useEffect, useState } from "react";
import { getRecent, recordRecent as recordStored } from "@/lib/storage";

export function useRecent() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(getRecent());
  }, []);

  const record = useCallback((id: string) => {
    setIds(recordStored(id));
  }, []);

  return { ids, record };
}
