export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-8">
      <div className="text-center">
        <h1 className="hero-title text-4xl font-bold">
          Our Premium Products
        </h1>
        <p className="text-gray-600 mt-2">
          Handpicked items just for you
        </p>
      </div>
      {children}
    </section>
  );
}
