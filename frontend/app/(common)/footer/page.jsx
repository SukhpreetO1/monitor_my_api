export function Footer({ text }) {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="container mx-auto text-center">{text}</div>
    </footer>
  );
}