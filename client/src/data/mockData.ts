import {
  ShieldCheck,
  Box,
  TrendingUp,
  ListChecks,
  Award,
  Globe2
} from "lucide-react";

/* ============================= */
/*            INFO BAR           */
/* ============================= */

export const infoBarItems = [
  "U.S. Registered Business",
  "MAP Compliant",
  "Amazon Marketplace Specialists"
];


/* ============================= */
/*             STATS             */
/* ============================= */

export const statsData = [
  {
    prefix: "Over",
    value: "500+",
    label: "SKUs Under\nManagement",
    highlight: false,
    icon: Box
  },
  {
    prefix: "Operating Across",
    value: "6+",
    label: "Marketplace\nCategories",
    highlight: false,
    icon: ListChecks
  },
  {
    value: "U.S. Wide",
    label: "Distribution Network",
    highlight: true,
    icon: Globe2
  },
  {
    value: "4+",
    label: "Years Proven\nExperience",
    highlight: false,
    icon: Award
  }
];


/* ============================= */
/*      BRAND PROTECTION         */
/* ============================= */

export const protectionFeatures = [
  {
    title: "MAP Policy Compliance",
    description:
      "We strictly follow Minimum Advertised Price guidelines and never engage in price undercutting.",
    icon: ShieldCheck
  },
  {
    title: "Centralized Marketplace Distribution",
    description:
      "We exclusively manage brands on our own storefront and prevent unauthorized resellers or gray market sales.",
    icon: Box
  },
  {
    title: "Inventory Forecasting",
    description:
      "We use historical & forward-looking data to prevent overstocking, price drops, and inventory mismanagement.",
    icon: TrendingUp
  },
  {
    title: "Professional Listings",
    description:
      "We use best-in-class tools to manage listings that follow your guidelines and protect brand positioning.",
    icon: ListChecks
  }
];


/* ============================= */
/*            BRANDS             */
/* ============================= */

export const brands = [
  { name: "TechNova", logo: "TN" },
  { name: "Lumina", logo: "LU" },
  { name: "AuraHealth", logo: "AH" },
  { name: "PetPro", logo: "PP" },
  { name: "HomeEssentials", logo: "HE" }
];


/* ============================= */
/*           CATEGORIES          */
/* ============================= */

export const categories = [
  "Health and Supplements",
  "Beauty and Personal Care",
  "Pet Supplies",
  "Home and Household",
  "Electronics and Accessories",
  "Automotive and Tools"
];


/* ============================= */
/*            PRODUCTS           */
/* ============================= */

export const products = [
  {
    id: 1,
    title: "Premium Whey Protein",
    category: "Health",
    description: "High-quality isolate for optimal recovery and performance.",
    price: "$39.99",
    image:
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&q=80"
  },
  {
    id: 2,
    title: "Smart Home Security Hub",
    category: "Electronics",
    description:
      "Next-gen centralized control for all your smart devices.",
    price: "$129.99",
    image:
      "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500&q=80"
  },
  {
    id: 3,
    title: "Organic Pet Shampoo",
    category: "Pet Supplies",
    description:
      "Gentle, natural formula for sensitive coats and skin.",
    price: "$18.50",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500&q=80"
  }
];


/* ============================= */
/*            PROCESS            */
/* ============================= */

export const processSteps = [
  {
    step: "01",
    title: "Brand Review and Approval",
    description:
      "We evaluate your product line and current marketplace presence to ensure a mutually beneficial partnership."
  },
  {
    step: "02",
    title: "Authorized Reseller Agreement",
    description:
      "Formalizing our partnership with clear guidelines on pricing, representation, and distribution."
  },
  {
    step: "03",
    title: "Inventory Integration",
    description:
      "Seamlessly onboarding your SKUs into our warehouse network and marketplace platforms."
  },
  {
    step: "04",
    title: "Managed Marketplace Distribution",
    description:
      "Active management of your listings, inventory, and brand protection across the ecosystem."
  }
];


/* ============================= */
/*              FAQ              */
/* ============================= */

export const faqs = [
  {
    question: "Do you sell outside of Amazon?",
    answer:
      "While Amazon is our primary specialty, we also maintain a presence on Walmart, eBay, and direct-to-consumer channels depending on the brand agreement."
  },
  {
    question: "How do you handle MAP violators?",
    answer:
      "We strictly adhere to MAP policies ourselves. By acting as your authorized distributor, we help you consolidate the buy box and squeeze out unauthorized sellers who typically violate MAP."
  },
  {
    question: "What are your payment terms?",
    answer:
      "We typically work on traditional wholesale PO terms, purchasing inventory upfront. Specific terms are negotiated during the onboarding phase."
  },
  {
    question: "Will you change our product listings?",
    answer:
      "Only if agreed upon. We offer listing optimization as a value-add service to increase conversions, but we always respect the brand's creative guidelines."
  },
  {
    question: "How long does onboarding take?",
    answer:
      "Typically 1–2 weeks from the signing of the reseller agreement to our first PO and active listing management."
  }
];