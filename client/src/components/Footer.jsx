import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 py-4 mt-4">
      <div className="container mx-auto px-4 text-sm">
        © {new Date().getFullYear()} Bluecow
      </div>
    </footer>
  );
}
