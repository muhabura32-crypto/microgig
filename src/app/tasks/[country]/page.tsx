import { Metadata } from 'next';
import { COUNTRIES_SEO } from '@/lib/seo';
import TasksPageContent from '@/components/tasks/TasksPageContent';

type Props = {
  params: Promise<{ country: string }>;
};

export async function generateStaticParams() {
  return Object.keys(COUNTRIES_SEO).map((country) => ({
    country: country.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const countryData = COUNTRIES_SEO[country.toUpperCase() as keyof typeof COUNTRIES_SEO];
  
  if (!countryData) {
    return {
      title: 'Tasks | AfriGig',
      description: 'Browse available micro-tasks and earn money online.',
    };
  }

  return {
    title: `Earn Money in ${countryData.name} | AfriGig`,
    description: countryData.description,
    keywords: countryData.keywords.split(', '),
    openGraph: {
      title: `Earn Money in ${countryData.name} | AfriGig`,
      description: countryData.description,
      type: 'website',
    },
    alternates: {
      canonical: `https://afrigig.com/tasks/${country.toLowerCase()}`,
      languages: {
        'en-US': `https://afrigig.com/tasks/${country.toLowerCase()}`,
      },
    },
  };
}

// JSON-LD for country pages
const generateCountryJsonLd = (country: string, countryName: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `Earn Money in ${countryName}`,
  description,
  publisher: {
    '@type': 'Organization',
    name: 'AfriGig',
  },
  mainEntity: {
    '@type': 'ItemList',
    name: `Micro-tasks in ${countryName}`,
    description: `Available earning opportunities in ${countryName}`,
  },
});

export default async function CountryTasksPage({ params }: Props) {
  const { country } = await params;
  const countryData = COUNTRIES_SEO[country.toUpperCase() as keyof typeof COUNTRIES_SEO];
  
  if (!countryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Country not found</h1>
          <p className="text-gray-600 mt-2">Please select a valid African country.</p>
        </div>
      </div>
    );
  }

  const jsonLd = generateCountryJsonLd(country, countryData.name, countryData.description);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TasksPageContent 
        country={country.toUpperCase()} 
        countryName={countryData.name}
      />
    </>
  );
}
