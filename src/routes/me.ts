import express from "express";
import { dashboardPayload } from "../dto";
import { authRequired } from "../middleware";
import { updateUser } from "../repositories/userRepository";
import { optionalString } from "../validators";

export const meRouter = express.Router();

meRouter.get("/", authRequired(async (_req, res, user) => {
  res.json(await dashboardPayload(user));
}));

meRouter.patch("/", authRequired(async (req, res, user) => {
  const name = optionalString(req.body.name) || user.name;
  const phone = optionalString(req.body.phone);
  const bio = optionalString(req.body.bio);
  const avatarData = optionalString(req.body.avatarData);

  if (avatarData && !avatarData.startsWith("data:image/")) {
    res.status(400).json({ error: "A foto precisa ser uma imagem valida." });
    return;
  }

  await updateUser({ id: user.id, name, phone, bio, avatar_data: avatarData || user.avatar_data || "" });

  const updatedUser = { ...user, name, phone, bio, avatar_data: avatarData || user.avatar_data || "" };
  res.json(await dashboardPayload(updatedUser));
}));
