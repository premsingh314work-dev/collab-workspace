const isProduction = process.env.NODE_ENV === "production";
export const SetCookies = async (token, res) => {
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: isProduction, // only HTTPS in production
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });
};
