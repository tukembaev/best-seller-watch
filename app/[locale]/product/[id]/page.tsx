export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div className="container px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">ProductPage</h1>
      <p className="mt-4 text-sm sm:text-base text-muted-foreground">
        Product ID: {params.id}
      </p>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground">
        This is the product detail page placeholder. Will be developed later.
      </p>
    </div>
  );
}

