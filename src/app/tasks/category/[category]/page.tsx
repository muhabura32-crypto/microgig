import { Metadata } from 'next';
import { CATEGORIES_SEO } from '@/lib/seo';
import TasksPageContent from '@/components/tasks/TasksPageContent';

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  return Object.keys(CATEGORIES_SEO).map((category) => ({
    category: category.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const categoryData = CATEGORIES_SEO[category.toLowerCase() as keyof typeof CATEGORIES_SEO];
  
  if (!categoryData) {
    return {
      title: 'Tasks | AfriGig',
      description: 'Browse available micro-tasks and earn money online.',
    };
  }

  return {
    title: `${categoryData.name} Tasks | Earn Money Online | AfriGig`,
    description: categoryData.description,
    keywords: categoryData.keywords.split(', '),
    openGraph: {
      title: `${categoryData.name} Tasks | Earn Money Online | AfriGig`,
      description: categoryData.description,
      type: 'website',
    },
    alternates: {
      canonical: `https://afrigig.com/tasks/category/${category.toLowerCase()}`,
      languages: {
        'en-US': `https://afrigig.com/tasks/category/${category.toLowerCase()}`,
      },
    },
  };
}

// JSON-LD for category pages
const generateCategoryJsonLd = (category: string, categoryName: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `${categoryName} Tasks - Earn Money Online`,
  description,
  publisher: {
    '@type': 'Organization',
    name: 'AfriGig',
  },
  mainEntity: {
    '@type': 'ItemList',
    name: `${categoryName} Tasks`,
    description: `Available ${categoryName.toLowerCase()} tasks and earning opportunities`,
  },
});

export default async function CategoryTasksPage({ params }: Props) {
  const { category } = await params;
  const categoryData = CATEGORIES_SEO[category.toLowerCase() as keyof typeof CATEGORIES_SEO];
  
  if (!categoryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Category not found</h1>
          <p className="text-gray-600 mt-2">Please select a valid task category.</p>
        </div>
      </div>
    );
  }

  const jsonLd = generateCategoryJsonLd(category, categoryData.name, categoryData.description);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TasksPageContent 
        category={category.toLowerCase()}
        categoryName={categoryData.name}
      />
    </>
  );
}
