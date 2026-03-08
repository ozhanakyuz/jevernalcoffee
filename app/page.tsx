import { getDictionary } from "@/i18n/get-dictionary";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { PageContent } from "@/components/PageContent";

export default async function HomePage() {
  const [en, tr] = await Promise.all([
    getDictionary("en"),
    getDictionary("tr"),
  ]);

  return (
    <LocaleProvider>
      <PageContent dicts={{ en, tr }} />
    </LocaleProvider>
  );
}
