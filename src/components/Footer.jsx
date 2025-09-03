export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 mt-12">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} RecipeFinder. All Rights Reserved.</p>
        <p className="text-sm mt-1">Built for Taylor, the busy professional.</p>
      </div>
    </footer>
  );
}
