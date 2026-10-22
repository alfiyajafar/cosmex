export default function MissionVision() {
  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto max-w-7xl px-8">

        <div className="mb-8 text-center">
          <p className="uppercase tracking-[0.35em] text-[#b58a3c]">
            OUR VALUES
          </p>

          <h2 className="mt-3 text-4xl font-light md:text-5xl">
            Built on trust.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          <div className="rounded-[30px] border border-gray-200 p-12 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="mb-8 text-5xl">
              🎯
            </div>

            <h3 className="mb-5 text-3xl font-medium">
              Our Mission
            </h3>

            <p className="leading-8 text-gray-600">
              To provide premium quality cosmetic,
              beauty, healthcare and personal care
              products through trusted partnerships,
              ensuring customer satisfaction and
              long-term value.
            </p>

          </div>

          <div className="rounded-[30px] border border-gray-200 p-12 transition duration-300 hover:-translate-y-2 hover:shadow-xl">

            <div className="mb-8 text-5xl">
              👁
            </div>

            <h3 className="mb-5 text-3xl font-medium">
              Our Vision
            </h3>

            <p className="leading-8 text-gray-600">
              To become one of the leading
              international trading companies
              recognized for excellence,
              innovation and premium product
              selection.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}