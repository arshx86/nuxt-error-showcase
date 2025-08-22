export default defineEventHandler(async (event) => {
  throw createError({
    statusCode: 401,
    message: "cats are cool",
  });
});
