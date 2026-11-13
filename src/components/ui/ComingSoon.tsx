import Link from "next/link";
import Container from "./Container";
import PageHeader from "./PageHeader";

/** Placeholder for pages whose content (policies, accounts) is still being finalised. Never invent legal text. */
export default function ComingSoon({ eyebrow, title, note }: { eyebrow: string; title: string; note: string }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <Container className="py-16 md:py-24">
        <div className="max-w-2xl space-y-5 text-chocolate/70 md:text-lg">
          <p>{note}</p>
          <p>
            Have a question in the meantime?{" "}
            <Link href="/contact" className="text-maroon underline underline-offset-4">
              Write to us
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
