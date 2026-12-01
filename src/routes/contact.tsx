import { useSiteT } from "@/i18n/store";
import { createFileRoute } from "@tanstack/react-router";
import { DictPage } from "@/components/InfoPage";
import { pageHead } from "@/lib/site";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Contact Ulli Hovli Turkmen fortress near Khiva by phone, WhatsApp or email."),
  component: Page,
});

function Page() {
  const t = useSiteT();
  return <DictPage page="contact" before={<><p><strong>{t.ui.addressLabel}:</strong> {t.ui.address}</p><p><strong>{t.ui.phone}:</strong> {SITE.phone}</p><p><strong>{t.ui.email}:</strong> {SITE.email}</p></>} />;
}
