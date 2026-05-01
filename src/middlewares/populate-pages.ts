"use strict";

export default () => {
  return async (ctx: any, next: any) => {
    if (ctx.path === "/api/pages") {
      ctx.query.populate = {
        sections: {
          populate: {
            heroHome: {
              populate: { buttons: true },
            },
            faqs: true,
            Stats: true,
            metrics: true,
          },
        },
      };
    }
    await next();
  };
};
