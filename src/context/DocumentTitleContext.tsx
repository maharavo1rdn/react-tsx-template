import { useEffect, useMemo, useState, type ReactNode } from "react";
import { DocumentTitleContext } from "@/hooks/useDocumentTitle";
import { appConfig } from "@/config/app";

interface DocumentTitleProviderProps {
  children: ReactNode;
}

export function DocumentTitleProvider({ children }: DocumentTitleProviderProps) {
  const [routeTitle, setRouteTitle] = useState<string | null>(null);
  const [pageTitle, setPageTitle] = useState<string | null>(null);

  const effectiveTitle = pageTitle ?? routeTitle;

  useEffect(() => {
    document.title = effectiveTitle
      ? `${effectiveTitle} - ${appConfig.name}`
      : appConfig.name;
  }, [effectiveTitle]);

  const value = useMemo(
    () => ({ setRouteTitle, setPageTitle }),
    []
  );

  return (
    <DocumentTitleContext.Provider value={value}>
      {children}
    </DocumentTitleContext.Provider>
  );
}
