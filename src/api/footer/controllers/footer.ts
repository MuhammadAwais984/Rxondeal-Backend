import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::footer.footer",
  ({ strapi }) => ({
    async find(ctx) {
      const footer = await strapi.documents("api::footer.footer").findFirst({
        populate: {
          logo: true,
          socialLinks: true,
          columns: {
            populate: { links: true },
          },
        },
      } as any);

      return { data: footer };
    },
  }),
);
