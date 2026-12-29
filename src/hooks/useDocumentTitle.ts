import { createContext, useContext, useEffect } from "react";

interface DocumentTitleContextValue {
  setRouteTitle: (title: string | null) => void;
  setPageTitle: (title: string | null) => void;
}

export const DocumentTitleContext =
  createContext<DocumentTitleContextValue | null>(null);

function useDocumentTitleContext(): DocumentTitleContextValue {
  const context = useContext(DocumentTitleContext);
  if (!context) {
    throw new Error(
      "useDocumentTitle / useRouteTitle doivent être utilisés dans <DocumentTitleProvider>"
    );
  }
  return context;
}

export function useRouteTitle(title: string | null) {
  const { setRouteTitle } = useDocumentTitleContext();

  useEffect(() => {
    setRouteTitle(title);
    return () => setRouteTitle(null);
  }, [title, setRouteTitle]);
}

export function useDocumentTitle(title: string | null) {
  const { setPageTitle } = useDocumentTitleContext();

  useEffect(() => {
    setPageTitle(title);
    return () => setPageTitle(null);
  }, [title, setPageTitle]);
}
