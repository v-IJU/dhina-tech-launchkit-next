/** Shapes returned by LaunchKit's Content API (/api/v1/content) and customer API (/api/v1/shop). */

export type Seo = { title: string | null; description: string | null; image: string | null };

export type Site = {
  name: string;
  tagline: string | null;
  logo: string | null;
  favicon: string | null;
  brand_color: string;
  footer_text: string | null;
  contact: {
    email: string | null;
    phone: string | null;
    whatsapp: string | null;
    hours: string | null;
    address: string | null;
    map_embed_url: string | null;
  };
  social: Partial<Record<'facebook' | 'instagram' | 'linkedin' | 'x' | 'youtube', string>>;
  seo: Seo & { allow_indexing: boolean; google_analytics_id: string | null };
  languages: { default: string; enabled: { code: string; name: string; native: string; dir: 'ltr' | 'rtl' }[] };
  features: {
    blog: boolean;
    newsletter: boolean;
    contact_form: boolean;
    customer_accounts: boolean;
    customer_registration: boolean;
    chat_widget?: boolean;
  };
};

export type MenuItem = { label: string; url: string; external: boolean; new_tab: boolean; children: MenuItem[] };
export type Menus = { header: MenuItem[]; footer: MenuItem[] };

export type Slide = { id: number; title: string; subtitle: string | null; button_text: string | null; button_url: string | null; image: string | null };
export type Service = { id: number; title: string; icon: string | null; summary: string | null };
export type Testimonial = { id: number; client_name: string; company: string | null; rating: number | null; quote: string; photo: string | null };
export type Faq = { id: number; question: string; answer: string; group: string | null };
export type Category = { id: number; name: string; slug: string; description: string | null; path: string; posts?: number };

export type Post = {
  id: number;
  title: string;
  slug: string;
  path: string;
  excerpt: string;
  content?: string;
  image: string | null;
  category: Category | null;
  author: string | null;
  published_at: string | null;
  reading_minutes: number;
  tags: string[];
  is_featured: boolean;
  locale: string;
  seo?: Seo;
  related?: Post[];
};

export type Paginated<T> = { data: T[]; meta: { current_page: number; last_page: number; per_page: number; total: number } };

/** A page-builder block. `data` = what staff typed; the other keys = content the block shows. */
export type Block = {
  type: string;
  data: Record<string, unknown>;
  slides?: Slide[];
  services?: Service[];
  testimonials?: Testimonial[];
  faqs?: Faq[];
  posts?: Post[];
  items?: { value: string; label: string }[];
  images?: string[];
  form?: { endpoint: string; method: string };
};

export type Page = {
  id: number;
  title: string;
  slug: string;
  path: string;
  is_home: boolean;
  locale: string;
  seo: Seo;
  blocks: Block[];
  updated_at: string | null;
};

export type SitemapItem = { path: string; updated_at: string | null; priority: number };

export type Address = {
  id: number;
  label: string | null;
  name: string;
  phone: string | null;
  line1: string;
  line2: string | null;
  city: string;
  state: string | null;
  postal_code: string | null;
  country: string;
  is_default: boolean;
  one_line: string;
};

export type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  date_of_birth: string | null;
  gender: 'female' | 'male' | 'other' | null;
  locale: string | null;
  avatar_url: string | null;
  marketing_opt_in: boolean;
  email_verified: boolean;
  needs_verification: boolean;
  two_factor: boolean;
  default_address?: Address | null;
  created_at: string | null;
};

/** What a form's server action returns to the form. */
export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
  twoFactor?: boolean;
  values?: Record<string, string>;
};
