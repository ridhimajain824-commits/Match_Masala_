import { useEffect } from "react";

// Each original HTML page had its own <title> and <body class="...">.
// Since React keeps one page open, this hook sets them when a page opens
// and clears the body class when the page closes.
export default function usePageSetup(title, bodyClass = "") {
  useEffect(() => {
    document.title = title;
    document.body.className = bodyClass;

    return () => {
      document.body.className = "";
    };
  }, [title, bodyClass]);
}
