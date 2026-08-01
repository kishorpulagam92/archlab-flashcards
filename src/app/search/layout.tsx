import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search across all data engineering and AI flashcards',
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
