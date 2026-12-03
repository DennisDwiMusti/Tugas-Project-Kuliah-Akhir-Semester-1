import { ContactList } from "@/components/content/contact-list";
import { PageHeader } from "@/components/content/page-header";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kontak",
  description:
    "Hubungi Dennis Dwi Musti melalui email, LinkedIn, atau GitHub. Nomor telepon tidak dipublikasikan.",
  path: "/kontak",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Hubungi saya"
        lead="Email adalah saluran utama. Profil LinkedIn dan GitHub dapat dibuka langsung melalui tautan di bawah."
      />

      <Section>
        <ContactList />

        <div className="mt-10">
          <Button href={`mailto:${site.email}`}>Kirim email</Button>
        </div>
      </Section>
    </>
  );
}
