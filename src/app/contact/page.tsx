import ContactClient from "./ContactClient";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const web3FormsKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.Web3Forms ||
    "";

  return <ContactClient web3FormsKey={web3FormsKey} />;
}
