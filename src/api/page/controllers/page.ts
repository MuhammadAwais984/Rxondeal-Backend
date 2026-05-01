import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::page.page",
  ({ strapi }) => ({
    async find(ctx) {
      const { filters } = ctx.query as any;

      const pages = await strapi.documents("api::page.page").findMany({
        filters,
        populate: {
          sections: {
            on: {
              // Deep nested — needs explicit populate
              "section.hero-home": {
                populate: {
                  heroHome: {
                    populate: { buttons: true, image: true },
                  },
                },
              },
              "section.features": {
                populate: {
                  Features: {
                    populate: { icon: true },
                  },
                },
              },
              "section.extra-features": {
                populate: {
                  extraFeatures: {
                    populate: { icon: true },
                  },
                },
              },
              "section.left-pic": {
                populate: {
                  LeftPic: {
                    populate: { bulletPoints: true, image: true },
                  },
                },
              },
              "section.right-pic": {
                populate: {
                  RightPic: {
                    populate: { bulletPoints: true, image: true },
                  },
                },
              },

              "section.create-account": {
                populate: {
                  createAccount: {
                    populate: { buttons: true },
                  },
                },
              },
              "section.about-story": {
                populate: {
                  aboutStory: {
                    populate: { Stats: true, image: true },
                  },
                },
              },
              "section.about-features": {
                populate: {
                  aboutFeatures: {
                    populate: { icon: true },
                  },
                },
              },
              "section.team": {
                populate: {
                  team: {
                    populate: {
                      members: {
                        populate: { image: true }, // ← image is inside members
                      },
                    },
                  },
                },
              },
              "section.form": {
                populate: {
                  form: {
                    populate: { fileds: true, button: true },
                  },
                },
              },
              "section.message": {
                populate: {
                  message: {
                    populate: { image: true },
                  },
                },
              },
              "section.onboard": {
                populate: {
                  onboard: {
                    populate: { icons: true, points: true, button: true },
                  },
                },
              },
              "section.hero-style2": {
                populate: {
                  image: true,
                },
              },
              // Everything else — use * for automatic
              "section.stats": { populate: "*" },
              "section.questions-answer": { populate: "*" },
              "section.metrics": { populate: "*" },
              "section.matrics-style2": { populate: "*" },
              "section.about-hero": { populate: "*" },
              // "section.hero-style2": {
              //   populate: { image: true },
              // },
              "section.hero-style3": { populate: "*" },
              "section.partners": {
                populate: { partners: true },
              },
              "section.overview": { populate: "*" },
              "section.points": {
                populate: { points: true },
              },
              "section.verticle-cards": {
                populate: { cards: true },
              },
              // Add new sections here with populate: "*"
            },
          },
        },
      });

      return { data: pages };
    },
  }),
);
