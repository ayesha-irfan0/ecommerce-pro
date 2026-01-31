export default function Contact() {
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

      <form className="space-y-4">
        <input
          placeholder="Name"
          className="w-full border p-3 rounded"
        />
        <input
          placeholder="Email"
          className="w-full border p-3 rounded"
        />
        <textarea
          placeholder="Message"
          className="w-full border p-3 rounded"
        />
        <button className="bg-indigo-600 text-white px-6 py-2 rounded">
          Send Message
        </button>
      </form>
    </div>
  );
}
