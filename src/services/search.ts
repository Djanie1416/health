import { getProducts, findProductById } from './products';
import { availableSchemes } from './insurance';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'product' | 'insurance' | 'service' | 'page';
  url: string;
  category?: string;
}

// Static data for services and pages
const services = [
  {
    id: 'video-consultation',
    title: 'Video Consultation',
    description: '24/7 access to certified doctors via secure video calls',
    type: 'service' as const,
    url: '/consult-doctor',
    category: 'Consultation'
  },
  {
    id: 'express-pharmacy',
    title: 'Express Pharmacy',
    description: '30-minute delivery of authentic medications',
    type: 'service' as const,
    url: '/e-pharmacy',
    category: 'Pharmacy'
  },
  {
    id: 'health-records',
    title: 'Health Records',
    description: 'Secure digital health records accessible anytime',
    type: 'service' as const,
    url: '/dashboard',
    category: 'Records'
  },
  {
    id: 'hospital-network',
    title: 'Hospital Network',
    description: 'Connected network of accredited hospitals',
    type: 'service' as const,
    url: '/services',
    category: 'Network'
  },
  {
    id: 'health-insurance',
    title: 'Health Insurance',
    description: 'Comprehensive health insurance coverage',
    type: 'service' as const,
    url: '/health-insurance',
    category: 'Insurance'
  },
  {
    id: 'symptom-checker',
    title: 'Symptom Checker',
    description: 'AI-powered symptom analysis and health guidance',
    type: 'service' as const,
    url: '/symptom-checker',
    category: 'Health Tools'
  }
];

const pages = [
  {
    id: 'home',
    title: 'Home',
    description: 'Welcome to DNHEALTH - Your Health, Our Priority',
    type: 'page' as const,
    url: '/',
    category: 'Navigation'
  },
  {
    id: 'about',
    title: 'About Us',
    description: 'Learn more about DNHEALTH and our mission',
    type: 'page' as const,
    url: '/about',
    category: 'Navigation'
  },
  {
    id: 'contact',
    title: 'Contact',
    description: 'Get in touch with our support team',
    type: 'page' as const,
    url: '/contact',
    category: 'Navigation'
  },
  {
    id: 'outbreak-radar',
    title: 'Outbreak Radar',
    description: 'Real-time disease outbreak monitoring and alerts',
    type: 'page' as const,
    url: '/outbreak-radar',
    category: 'Health Tools'
  }
];

/**
 * Search across all data sources
 */
export async function searchAll(query: string): Promise<SearchResult[]> {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase();
  const results: SearchResult[] = [];

  // Search products
  try {
    const products = await getProducts(0); // No delay for search
    products.forEach(product => {
      if (
        product.name.toLowerCase().includes(lowerQuery) ||
        (product.description && product.description.toLowerCase().includes(lowerQuery)) ||
        (product.substitutes && product.substitutes.some(sub => sub.toLowerCase().includes(lowerQuery)))
      ) {
        results.push({
          id: product.id,
          title: product.name,
          description: product.description || 'No description available',
          type: 'product',
          url: `/e-pharmacy?product=${product.id}`,
          category: 'Pharmacy'
        });
      }
    });
  } catch (error) {
    console.error('Error searching products:', error);
  }

  // Search insurance schemes
  availableSchemes.forEach(scheme => {
    if (
      scheme.name.toLowerCase().includes(lowerQuery) ||
      scheme.description.toLowerCase().includes(lowerQuery)
    ) {
      results.push({
        id: scheme.id,
        title: scheme.name,
        description: scheme.description,
        type: 'insurance',
        url: `/health-insurance?scheme=${scheme.id}`,
        category: 'Insurance'
      });
    }
  });

  // Search services
  services.forEach(service => {
    if (
      service.title.toLowerCase().includes(lowerQuery) ||
      service.description.toLowerCase().includes(lowerQuery) ||
      service.category?.toLowerCase().includes(lowerQuery)
    ) {
      results.push(service);
    }
  });

  // Search pages
  pages.forEach(page => {
    if (
      page.title.toLowerCase().includes(lowerQuery) ||
      page.description.toLowerCase().includes(lowerQuery) ||
      page.category?.toLowerCase().includes(lowerQuery)
    ) {
      results.push(page);
    }
  });

  // Limit results to top 10 for performance
  return results.slice(0, 10);
}

/**
 * Get search suggestions based on partial query
 */
export async function getSearchSuggestions(query: string): Promise<string[]> {
  if (!query.trim() || query.length < 2) return [];

  const lowerQuery = query.toLowerCase();
  const suggestions: string[] = [];

  // Product names
  try {
    const products = await getProducts(0);
    products.forEach(product => {
      if (product.name.toLowerCase().startsWith(lowerQuery)) {
        suggestions.push(product.name);
      }
    });
  } catch (error) {
    console.error('Error getting product suggestions:', error);
  }

  // Service titles
  services.forEach(service => {
    if (service.title.toLowerCase().startsWith(lowerQuery)) {
      suggestions.push(service.title);
    }
  });

  // Insurance scheme names
  availableSchemes.forEach(scheme => {
    if (scheme.name.toLowerCase().startsWith(lowerQuery)) {
      suggestions.push(scheme.name);
    }
  });

  // Page titles
  pages.forEach(page => {
    if (page.title.toLowerCase().startsWith(lowerQuery)) {
      suggestions.push(page.title);
    }
  });

  // Remove duplicates and limit to 5 suggestions
  return [...new Set(suggestions)].slice(0, 5);
}
