export const PROJECT_META = [
  {
    id: 1,
    slug: "opol-tourism",
    title: "Opol Tourism",
    category: "Web / App",
    color: "bg-lime-400",
    img: "/projects/opol-tourism/landing.png",
  },
];

export const PROJECT_META_BY_SLUG = PROJECT_META.reduce((accumulator, item) => {
  accumulator[item.slug] = item;
  return accumulator;
}, {});
