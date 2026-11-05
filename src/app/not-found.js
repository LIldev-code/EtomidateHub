import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-gray-600 mb-6">The page you are looking for does not exist or has been moved.</p>
      <Link href="/shop" className="text-[#00246B] hover:underline">
        Back to Shop
      </Link>
    </div>
  );
}
