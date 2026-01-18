import Container from "@/components/Container";
import SectionHeading from "../_components/shared/SectionHeading";
import ItemPostForm from "./_components/ItemPostForm";

export default function AddItemPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-linear-to-br from-base-200/70 via-base-100 to-base-200 border-b border-base-300">
        <Container className="py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Add New Item
          </h1>
          <p className="text-lg md:text-xl text-base-content/80 max-w-3xl mx-auto leading-relaxed">
            Upload an image, set details, and publish to your collection.
          </p>
        </Container>
      </section>
      <Container className="py-8">
        <ItemPostForm></ItemPostForm>
      </Container>
    </div>
  );
}
