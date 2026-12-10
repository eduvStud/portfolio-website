import { createContext, useContext, useEffect, useState } from "react";

export const API_URL = import.meta.env.VITE_API_URL || "/api";

export const resolveContentAssetUrl = (url) => {
  if (!url) return null;
  if (/^(https?:|data:|\/)/.test(url)) return url;
  const normalized = url.replace(/\\/g, "/").replace(/^(\.\/)?(src\/)?/, "");
  if (normalized.startsWith("media/")) {
    return `/${normalized}`;
  }
  return url;
};

export const defaultContent = {
  profile: {
    name: "Vusani Earl Mulaudzi",
    shortName: "V. EARL",
    email: "matakanyevusi@outlook.com",
    location: "Johannesburg, South Africa",
    resumeUrl: "",
  },
  home: {
    heroMediaUrl: "media/screen.png",
    heroMediaPoster: "",
    shopflowImage: "",
    auraImage: "",
    constructImage: "",
    blogOneImage: "",
    blogTwoImage: "",
    blogThreeImage: "",
  },
  social: {
    github: "",
    linkedin: "https://www.linkedin.com/in/vusani-mulaudzi-b5a104317/",
    instagram: "https://www.instagram.com/sir.earl__/",
    readcv: "",
    rss: "",
  },
  projects: [
    {
      slug: "clothing-store",
      title: "La Earl Ettofe",
      year: "2026",
      category: "E-commerce",
      image: "media/laearl.png",
      summary: "A high-performance retail orchestration layer designed for rapid scaling.",
      tags: "React, D3.js, Node.js",
      caseStudyUrl: "",
    },
    {
      slug: "digital-design-studio",
      title: "I Byte Cookies Studios",
      year: "2026",
      category: "Design Agency",
      image: "media/ibyte.png",
      summary: "Web app designed to promote and host customers for all digital product needs.",
      tags: "Node.js, React, PostgreSQL",
      caseStudyUrl: "",
    },
    {
      slug: "student-preparation-platform",
      title: "Student Preparation Platform",
      year: "2026",
      category: "Web-app",
      image: "media/growlink.jpeg",
      summary: "A digital platform designed to help students find various opportunities such as jobs and funding.",
      tags: "React, Node.js, PostgreSQL",
      caseStudyUrl: "",
      body: "I co-developed this application for a client in order to help bridge the gap between students and opportunities.\n\nMore details will be released closer to the release date.",
    },
    {
      slug: "student-accommodation",
      title: "Fulo Student Living",
      year: "2026",
      category: "Student Accommodation",
      image: "media/fulostud.jpeg",
      summary: "A platform meant to promote student accommodation along with streamlining day-to-day operations for landlords and students.",
      tags: "React, Node.js, PostgreSQL",
      caseStudyUrl: "",
      body: "I designed and developed this platform from the ground up for an accommodation company located in Thohoyandou, Limpopo for mainly Univen students.\n\nMore details closer to release date.",
    },
  ],
  partners: [
    {
      name: "Growlink",
      description: "Student opportunity platform bridging the gap between students and careers.",
      image: "media/growlink.jpeg",
      websiteUrl: "",
      caseStudyUrl: "/projects/student-preparation-platform",
    },
    {
      name: "Fulo Student Living",
      description: "Student accommodation platform in Thohoyandou, Limpopo.",
      image: "media/fulostud.jpeg",
      websiteUrl: "",
      caseStudyUrl: "/projects/student-accommodation",
    },
  ],
  posts: [
    {
      slug: "building-for-performance",
      title: "Building for Performance Without Sacrificing Polish",
      category: "Performance",
      date: "2026-02-12",
      readTime: "6 min read",
      image: "media/blog/performance.svg",
      excerpt: "A practical approach to keeping interfaces fast, intentional, and maintainable.",
      body: "Performance is not a final optimization pass. It is a sequence of decisions made from the first component boundary to the final deployment.\n\nI start by reducing unnecessary work: fewer render paths, smaller assets, predictable state, and clear loading states. Then I measure the real experience instead of relying on assumptions.\n\nThe goal is not to make every interaction feel engineered. It is to remove friction so the design can feel effortless.",
      status: "published",
      credits: [],
    },
    {
      slug: "architecture-as-a-user-interface",
      title: "Architecture as a User Interface",
      category: "Architecture",
      date: "2026-03-04",
      readTime: "5 min read",
      image: "media/blog/architecture.svg",
      excerpt: "Why the structure behind an interface matters as much as its visible surface.",
      body: "Good interface architecture makes the correct path obvious. It gives teams a shared vocabulary and gives users a stable mental model.\n\nI prefer small, explicit boundaries over clever abstractions. Components should describe intent, data should move in one direction, and failures should be visible rather than hidden.\n\nWhen structure is clear, visual polish becomes easier to maintain and product changes become safer to ship.",
      status: "published",
      credits: [],
    },
    {
      slug: "design-systems-that-scale",
      title: "Design Systems That Scale with the Product",
      category: "Design Systems",
      date: "2026-04-18",
      readTime: "7 min read",
      image: "media/blog/design-systems.svg",
      excerpt: "A resilient system balances consistency, flexibility, and the needs of real teams.",
      body: "A design system is a product for the people building the product. Its value comes from adoption, not from the size of its component catalogue.\n\nStrong systems document decisions, expose useful constraints, and leave room for genuine product variation. They also make accessibility and responsive behavior default instead of optional.\n\nThe most useful question is not whether a component exists. It is whether the system helps a team make a better decision quickly.",
      status: "published",
      credits: [],
    },
  ],
  inquiries: [],
};

const ContentContext = createContext(null);

const cloneDefaultContent = () => JSON.parse(JSON.stringify(defaultContent));

const mergeContentDefaults = (storedContent) => {
  const defaults = cloneDefaultContent();
  const normalizeKey = (value) =>
    value
      ?.toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "";

  const mergeCollection = (baseItems, overrideItems, key) => {
    if (!Array.isArray(overrideItems)) return baseItems;
    if (overrideItems.length === 0) return baseItems;

    return overrideItems.map((item) => {
      const itemKeys = [
        normalizeKey(item?.[key]),
        normalizeKey(item?.title),
        normalizeKey(item?.name),
      ].filter(Boolean);
      const matchingDefault = baseItems.find((candidate) => {
        const candidateKeys = [
          normalizeKey(candidate?.[key]),
          normalizeKey(candidate?.title),
          normalizeKey(candidate?.name),
        ].filter(Boolean);
        return itemKeys.some((itemKey) => candidateKeys.includes(itemKey));
      });

      if (!matchingDefault) return item;
      return {
        ...merge(matchingDefault, item),
        ...(key === "slug" ? { slug: matchingDefault.slug } : {}),
      };
    });
  };

  const merge = (base, override) => {
    if (Array.isArray(base)) {
      if (!Array.isArray(override) || override.length === 0) return base;
      if (base === defaults.projects) {
        return mergeCollection(base, override, "slug");
      }
      if (base === defaults.partners) {
        return mergeCollection(base, override, "name");
      }
      if (base === defaults.posts) {
        return mergeCollection(base, override, "slug");
      }
      return override;
    }
    if (typeof base !== "object" || base === null) {
      return override === undefined || override === null ? base : override;
    }

    return Object.keys(base).reduce((merged, currentKey) => {
      const overrideValue = override?.[currentKey];
      if (overrideValue === undefined || overrideValue === null || (typeof overrideValue === "string" && overrideValue.trim() === "")) {
        merged[currentKey] = base[currentKey];
      } else {
        merged[currentKey] = merge(base[currentKey], overrideValue);
      }
      return merged;
    }, {});
  };

  return merge(defaults, storedContent || {});
};

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(cloneDefaultContent);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadContent = async () => {
      try {
        const response = await fetch(`${API_URL}/content`);
        if (response.ok) {
          const payload = await response.json();
          if (active && payload?.content) {
            setContent(mergeContentDefaults(payload.content));
          }
        }
      } catch {
        // The bundled defaults keep the public site usable when the API is offline.
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadContent();
    return () => {
      active = false;
    };
  }, []);

  const resetContent = () => setContent(cloneDefaultContent());

  return (
    <ContentContext.Provider value={{ content, setContent, resetContent, isLoading }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used within ContentProvider");
  return context;
};